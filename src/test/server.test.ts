import { afterEach, describe, expect, it, vi } from "vitest";
import server, { SECURITY_HEADERS } from "@/server";

const fetchPage = vi.hoisted(() => vi.fn());
vi.mock("@tanstack/react-start/server-entry", () => ({ default: { fetch: fetchPage } }));
const respond = () => server.fetch(new Request("http://localhost/test"), {}, {});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("SSR status handling", () => {
  it("preserves a missing page response", async () => {
    const missing = new Response("missing", { status: 404 });
    fetchPage.mockResolvedValueOnce(missing);
    expect(await respond()).toBe(missing);
  });

  it("returns a generic HTML 500 on thrown or wrapped server errors", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetchPage
      .mockRejectedValueOnce(new Error("private error"))
      .mockResolvedValueOnce(
        Response.json({ unhandled: true, message: "HTTPError" }, { status: 500 }),
      );
    for (let i = 0; i < 2; i++) {
      const response = await respond();
      expect(response.status).toBe(500);
      expect(response.headers.get("content-type")).toContain("text/html");
      const body = await response.text();
      expect(body).toContain("This page didn't load");
      expect(body).not.toMatch(/private error|HTTPError/);
    }
  });
});

describe("Redirects and headers", () => {
  const get = (url: string, method = "GET") => server.fetch(new Request(url, { method }), {}, {});

  it("permanently redirects replaced comparison page to the new blog post", async () => {
    fetchPage.mockClear();
    const response = await get("https://www.example.com/yala-vs-udawalawe-vs-wilpattu?ref=nav");
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe(
      "https://www.example.com/blog/best-safari-parks-sri-lanka?ref=nav",
    );
    expect(fetchPage).not.toHaveBeenCalled();
  });

  it("permanently redirects a trailing slash to the canonical path, keeping the query", async () => {
    fetchPage.mockClear();
    const response = await get("https://www.example.com/about/?utm_source=x");
    expect(response.status).toBe(308);
    expect(response.headers.get("location")).toBe("https://www.example.com/about?utm_source=x");
    expect(fetchPage).not.toHaveBeenCalled();
  });

  it("never turns a slash-prefixed path into an off-site redirect", async () => {
    const response = await get("https://www.example.com//evil.example/");
    expect(new URL(response.headers.get("location")!).origin).toBe("https://www.example.com");
  });

  it("leaves the home page and non-GET requests to the app", async () => {
    fetchPage.mockResolvedValue(new Response("ok", { status: 200 }));
    expect((await get("https://www.example.com/")).status).toBe(200);
    expect((await get("https://www.example.com/x/", "POST")).status).toBe(200);
    fetchPage.mockReset();
  });

  it("adds baseline security headers, also to immutable responses", async () => {
    const immutable = new Response("ok", { status: 200 });
    Object.defineProperty(immutable, "headers", {
      value: Object.freeze(
        Object.assign(new Headers(), {
          set() {
            throw new TypeError("immutable");
          },
        }),
      ),
    });
    for (const page of [new Response("ok"), immutable]) {
      fetchPage.mockResolvedValueOnce(page);
      const response = await get("https://www.example.com/about");
      for (const [name, value] of Object.entries(SECURITY_HEADERS)) {
        expect(response.headers.get(name)).toBe(value);
      }
    }
  });
});
