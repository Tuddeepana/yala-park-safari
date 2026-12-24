import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8", ...SECURITY_HEADERS },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Baseline hardening for HTML responses. Framing is deliberately NOT restricted
 * (no X-Frame-Options / frame-ancestors) because the Lovable editor previews the
 * site in an iframe; add it once that is no longer needed.
 */
export const SECURITY_HEADERS: Record<string, string> = {
  "x-content-type-options": "nosniff",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=(), payment=()",
};

function withSecurityHeaders(response: Response): Response {
  try {
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      if (!response.headers.has(name)) response.headers.set(name, value);
    }
    return response;
  } catch {
    // Headers are immutable (e.g. a proxied fetch Response): copy into a new one.
    const headers = new Headers(response.headers);
    for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
      if (!headers.has(name)) headers.set(name, value);
    }
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
}

const LEGACY_REDIRECTS: Record<string, string> = {
  "/yala-vs-udawalawe-vs-wilpattu": "/blog/best-safari-parks-sri-lanka",
};

/**
 * Permanent 301 redirects for consolidated/replaced URLs so search equity
 * passes directly without an intermediate trailing-slash hop.
 */
export function legacyPageRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  const clean = "/" + url.pathname.replace(/^\/+/, "").replace(/\/+$/, "");
  const target = LEGACY_REDIRECTS[clean];
  if (!target) return null;
  return new Response(null, {
    status: 301,
    headers: { location: `${url.origin}${target}${url.search}`, ...SECURITY_HEADERS },
  });
}

/**
 * `/about/` → 308 `/about`. The router's own redirect is a temporary 307, which
 * search engines treat as two separate URLs. Same-origin only: the Location is
 * built from the request origin, and leading slashes are collapsed so
 * `//evil.example/` can never become a protocol-relative redirect.
 */
export function trailingSlashRedirect(request: Request): Response | null {
  if (request.method !== "GET" && request.method !== "HEAD") return null;
  const url = new URL(request.url);
  if (url.pathname === "/" || !url.pathname.endsWith("/")) return null;
  const path = "/" + url.pathname.replace(/^\/+/, "").replace(/\/+$/, "");
  return new Response(null, {
    status: 308,
    headers: { location: `${url.origin}${path}${url.search}`, ...SECURITY_HEADERS },
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const legacyRedirect = legacyPageRedirect(request);
    if (legacyRedirect) return legacyRedirect;
    const redirect = trailingSlashRedirect(request);
    if (redirect) return redirect;
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return withSecurityHeaders(await normalizeCatastrophicSsrResponse(response));
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8", ...SECURITY_HEADERS },
      });
    }
  },
};
