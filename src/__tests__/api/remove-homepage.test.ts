import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import type { NextApiRequest, NextApiResponse } from "next";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import handler from "../../pages/api/remove-homepage";

const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), "remove-homepage-"));
const repoRoot = path.join(tmpRoot, "repo");

function writeFakeRepo() {
  const files: Record<string, string> = {
    "src/pages/_app.tsx": "APP ORIGINAL",
    "src/pages/index.tsx": "INDEX ORIGINAL",
    "src/ui/styles/GlobalStyles.ts": "GS ORIGINAL",
    "src/homepage/components/Layout/index.tsx": "LAYOUT",
    "src/pages/api/remove-homepage.ts": "ROUTE SELF",
  };
  for (const [relative, content] of Object.entries(files)) {
    const absolute = path.join(repoRoot, relative);
    fs.mkdirSync(path.dirname(absolute), { recursive: true });
    fs.writeFileSync(absolute, content, "utf8");
  }
}

const readRepo = (relative: string) => fs.readFileSync(path.join(repoRoot, relative), "utf8");

const repoExists = (relative: string) => fs.existsSync(path.join(repoRoot, relative));

interface FakeResponse {
  statusCode: number;
  body: unknown;
  status(code: number): FakeResponse;
  json(payload: unknown): FakeResponse;
}

function createResponse(): FakeResponse {
  const response: FakeResponse = {
    statusCode: 200,
    body: null,
    status(code) {
      response.statusCode = code;
      return response;
    },
    json(payload) {
      response.body = payload;
      return response;
    },
  };
  return response;
}

const callHandler = async (method: string) => {
  const res = createResponse();
  await handler({ method } as NextApiRequest, res as unknown as NextApiResponse);
  return res;
};

describe("remove-homepage API", () => {
  beforeEach(() => {
    process.env.REMOVE_HOMEPAGE_ROOT = repoRoot;
    writeFakeRepo();
  });

  afterEach(() => {
    delete process.env.REMOVE_HOMEPAGE_ROOT;
    vi.unstubAllEnvs();
    fs.rmSync(tmpRoot, { recursive: true, force: true });
  });

  it("rejects non-POST methods with 405 and touches nothing", async () => {
    const res = await callHandler("GET");
    expect(res.statusCode).toBe(405);
    expect(res.body).toEqual({ success: false });
    expect(readRepo("src/pages/_app.tsx")).toBe("APP ORIGINAL");
    expect(repoExists("src/homepage")).toBe(true);
  });

  it("rejects POST outside development with 403 and touches nothing", async () => {
    vi.stubEnv("NODE_ENV", "production");
    const res = await callHandler("POST");
    expect(res.statusCode).toBe(403);
    expect(res.body).toEqual({ success: false });
    expect(readRepo("src/pages/_app.tsx")).toBe("APP ORIGINAL");
    expect(repoExists("src/homepage")).toBe(true);
  });

  it("reverts wiring, removes the package and self-deletes in development", async () => {
    vi.stubEnv("NODE_ENV", "development");
    const res = await callHandler("POST");

    expect(res.statusCode).toBe(200);
    expect(res.body).toEqual({ success: true });

    expect(readRepo("src/pages/_app.tsx")).toContain("ToastProvider");
    expect(readRepo("src/pages/_app.tsx")).toContain("SessionProvider");
    expect(readRepo("src/pages/index.tsx")).toContain("<h1>home page</h1>");
    expect(readRepo("src/ui/styles/GlobalStyles.ts")).toContain("createGlobalStyle");
    expect(repoExists("src/homepage")).toBe(false);
    expect(repoExists("src/pages/api/remove-homepage.ts")).toBe(false);
  });

  it("returns 500 when a file operation fails", async () => {
    vi.stubEnv("NODE_ENV", "development");
    fs.rmSync(path.join(repoRoot, "src/pages/_app.tsx"));
    fs.mkdirSync(path.join(repoRoot, "src/pages/_app.tsx"));

    const res = await callHandler("POST");

    expect(res.statusCode).toBe(500);
    expect(res.body).toEqual({ success: false, error: expect.any(String) });
  });
});
