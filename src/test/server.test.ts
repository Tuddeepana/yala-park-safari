import { afterEach, describe, expect, it, vi } from "vitest";
import server from "@/server";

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
