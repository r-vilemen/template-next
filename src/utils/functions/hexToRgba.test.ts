import { describe, expect, it } from "vitest";
import { hexToRgba } from "./hexToRgba";

describe("hexToRgba", () => {
  it("converts a 6-digit hex color to rgba", () => {
    expect(hexToRgba("#12b072", 0.5)).toBe("rgba(18, 176, 114, 0.5)");
  });

  it("accepts hex without the hash", () => {
    expect(hexToRgba("12b072", 1)).toBe("rgba(18, 176, 114, 1)");
  });

  it("converts a 3-digit hex color to rgba", () => {
    expect(hexToRgba("#fff", 0.2)).toBe("rgba(255, 255, 255, 0.2)");
  });

  it("returns black for an invalid hex", () => {
    expect(hexToRgba("invalid", 0.5)).toBe("rgba(0, 0, 0, 0.5)");
  });
});
