import { afterEach, describe, expect, it, vi } from "vitest";
import { currentDay, currentMonth, currentYear } from "./getDate";

describe("getDate", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the year, month and day of the current date", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2024-06-15T12:00:00"));

    expect(currentYear()).toBe(2024);
    expect(currentMonth()).toBe(5);
    expect(currentDay()).toBe(15);
  });
});
