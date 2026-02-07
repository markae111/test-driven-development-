import { describe, test, expect } from "vitest";
import { findMax } from "./findmax";

describe("findMax function", () => {
  test("finds the maximum number in an array of positive numbers", () => {
    expect(findMax([1, 3, 5, 6])).toBe(6);
  });
  test("finds the maximum number in an array of negative numbers", () => {
    expect(findMax([-3, -12, -2, -44, -6])).toBe(-2);
  });
});
