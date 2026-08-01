import { describe, expect, it } from "vitest";
import { en, pt } from "./translations";

const keysOf = (value: object) => Object.keys(value).sort();

describe("translations", () => {
  it("has the same top-level keys in pt and en", () => {
    expect(keysOf(pt)).toEqual(keysOf(en));
  });

  it("has the same nested keys in each section", () => {
    const keys = Object.keys(pt) as Array<keyof typeof pt>;
    for (const key of keys) {
      const ptValue = pt[key];
      const enValue = en[key];
      if (typeof ptValue === "object" && ptValue !== null && !Array.isArray(ptValue)) {
        expect(keysOf(ptValue)).toEqual(keysOf(enValue));
      }
    }
  });

  it("has arrays of the same length", () => {
    expect(pt.features.items.length).toBe(en.features.items.length);
    expect(pt.howToUse.steps.length).toBe(en.howToUse.steps.length);
    expect(pt.commands.items.length).toBe(en.commands.items.length);
    expect(pt.metrics.items.length).toBe(en.metrics.items.length);
  });

  it("has the same keys for each item in the arrays", () => {
    pt.features.items.forEach((item, index) => {
      expect(keysOf(item)).toEqual(keysOf(en.features.items[index]));
    });
    pt.howToUse.steps.forEach((step, index) => {
      expect(keysOf(step)).toEqual(keysOf(en.howToUse.steps[index]));
    });
    pt.commands.items.forEach((item, index) => {
      expect(keysOf(item)).toEqual(keysOf(en.commands.items[index]));
    });
    pt.metrics.items.forEach((item, index) => {
      expect(keysOf(item)).toEqual(keysOf(en.metrics.items[index]));
    });
  });
});
