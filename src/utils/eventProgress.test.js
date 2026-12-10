import {
  calculateProgress,
  clampProgressPercent,
} from "./eventProgress";

describe("clampProgressPercent", () => {
  test.each([
    [-10, 0],
    [0, 0],
    [45, 45],
    [100, 100],
    [150, 100],
    [Number.NaN, 0],
    [Number.POSITIVE_INFINITY, 100],
    [Number.NEGATIVE_INFINITY, 0],
    [undefined, 0],
    [null, 0],
    ["not-a-number", 0],
    ["25", 25],
  ])("clamps %p to %p", (input, expected) => {
    expect(clampProgressPercent(input)).toBe(expected);
  });
});

describe("calculateProgress", () => {
  test.each([
    [50, 500, 10],
    [500, 500, 100],
    [600, 500, 100], // clamped upper bound
    [Number.POSITIVE_INFINITY, 500, 100], // clamped upper bound
    [Number.NEGATIVE_INFINITY, 500, 0], // clamped lower bound
    [-5, 500, 0], // clamped lower bound
    [0, 500, 0],
    [50, 0, 0], // no division by zero
    [50, -100, 0],
    [Number.NaN, 500, 0],
    [50, Number.NaN, 0],
    [undefined, undefined, 0],
    [null, null, 0],
    ["abc", 500, 0],
    [50, "abc", 0],
    ["50", "500", 10],
  ])("calculateProgress(%p, %p) === %p", (collected, total, expected) => {
    expect(calculateProgress(collected, total)).toBe(expected);
  });

  test("always returns a finite percentage in the inclusive 0–100 range", () => {
    const cases = [
      [Number.NaN, 1],
      [1, Number.NaN],
      [1, 0],
      [-1, 1],
      [1000, 1],
      ["", ""],
      [{}, []],
    ];

    for (const [collected, total] of cases) {
      const result = calculateProgress(collected, total);
      expect(Number.isFinite(result)).toBe(true);
      expect(result).toBeGreaterThanOrEqual(0);
      expect(result).toBeLessThanOrEqual(100);
    }
  });
});
