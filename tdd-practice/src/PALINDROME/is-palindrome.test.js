import { describe, test, expect } from "vitest";
import { isPalindrome } from "./is-palindrome";

describe("reverseString function", () => {
  test("returns true for a palindrome", () => {
    expect(isPalindrome("madam")).toBe(true);
  });
  test("returns false for a non-palindrome", () => {
    expect(isPalindrome("wire")).toBe(false);
  });
});
