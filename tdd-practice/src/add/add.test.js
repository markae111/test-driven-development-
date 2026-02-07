import {describe, test, expect} from 'vitest'
import { add } from './add'

describe("add function", () => {
  test("adds two positive numbers", () => {
    expect(add(2, 3)).toBe(5);
  })
  test("adds two negative numbers", () => {
    expect(add(-3, -7)).toBe(-10);
  });
});