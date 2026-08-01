import { describe, expect, it } from "vitest";
import { formatToBRL } from "./valueFormat";

describe("formatToBRL", () => {
  it("formats a number as BRL currency", () => {
    expect(formatToBRL(1500)).toBe("R$\u00A01.500,00");
  });

  it("formats decimals", () => {
    expect(formatToBRL(9.9)).toBe("R$\u00A09,90");
  });
});
