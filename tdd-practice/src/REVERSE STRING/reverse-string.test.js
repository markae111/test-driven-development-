import { describe, test, expect } from "vitest";
import { reverseString } from "./reverse-String";

describe("reverseString function", () => {
  test("reverse a string", () => {
    expect(reverseString('marvel')).toBe('levram');
  });
  test("reverse a string", () => {
    expect(reverseString('wire')).toBe('eriw');
  });
});
