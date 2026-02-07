import { describe, test, expect } from "vitest";
import { divide } from "./divide";

describe("division function", () => {
  test("divides two positive numbers", () => {
    expect(divide(10, 2)).toBe(5);
  });
  test("return null when the enominator is 0", () => {
    expect(divide(10, 0)).toBe(null);
  });
});
