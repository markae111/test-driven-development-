import { describe, test, expect } from "vitest";
import { multiply } from "./multiply";

describe("multiply function", () => {
  test("multiplys two positive numbers", () => {
    expect(multiply(2, 3)).toBe(6);
  });
  test("multiplys two negative numbers", () => {
    expect(multiply(-3, -7)).toBe(21);
  });
});

