import { afterEach, describe, expect, it, vi } from "vitest";
import { ApiError, api, setAuthToken, setOnUnauthorized } from "./client";

const jsonResponse = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json" },
  });

describe("api client", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    setAuthToken(null);
    setOnUnauthorized(null);
  });

  it("returns parsed data on success", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(jsonResponse({ ok: true })));

    const data = await api.get<{ ok: boolean }>("/ping");

    expect(data).toEqual({ ok: true });
    expect(fetch).toHaveBeenCalledWith("/ping", expect.anything());
  });

  it("throws ApiError with the server message on a 500", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "erro interno" }, 500)),
    );

    let error: unknown;
    try {
      await api.get("/erro");
    } catch (caught) {
      error = caught;
    }

    expect(error).toBeInstanceOf(ApiError);
    expect((error as ApiError).status).toBe(500);
    expect((error as ApiError).message).toBe("erro interno");
  });

  it("calls onUnauthorized and throws ApiError on a 401", async () => {
    const onUnauthorized = vi.fn();
    setOnUnauthorized(onUnauthorized);
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(jsonResponse({ message: "não autorizado" }, 401)),
    );

    let error: unknown;
    try {
      await api.get("/protegido");
    } catch (caught) {
      error = caught;
    }

    expect(onUnauthorized).toHaveBeenCalledTimes(1);
    expect((error as ApiError).status).toBe(401);
  });

  it("adds the Authorization header when a token is set", async () => {
    setAuthToken("token-123");
    const fetchMock = vi.fn().mockResolvedValue(jsonResponse({ ok: true }));
    vi.stubGlobal("fetch", fetchMock);

    await api.get("/ping");

    const [, init] = fetchMock.mock.calls[0];
    expect(new Headers(init.headers).get("authorization")).toBe("Bearer token-123");
  });
});
