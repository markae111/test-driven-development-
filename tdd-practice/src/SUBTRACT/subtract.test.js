import { describe, test, expect } from "vitest";
import { subtract } from "./subtract";

describe("subtract function", () => {
  test("subtract two positive numbers", () => {
    expect(subtract(2, 3)).toBe(-1);
  })
  test("subtract two negative numbers", () => {
    expect(subtract(-3, -7)).toBe(4);
  });
});