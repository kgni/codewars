import { describe, expect, it } from "vitest";
import { sameCase, sameCaseRegex } from "./check_same_case";

function testCallback(callback: (a: any, b: any) => number) {
  it.for([
    { a: 0, b: "0", expected: -1 },
    { a: 0, b: 0, expected: -1 },
    { a: "a", b: "b", expected: 1 },
    { a: "a", b: "B", expected: 0 },
    { a: "A", b: "s", expected: 0 },
  ])(`$a & $b -> $expected)`, ({ a, b, expected }) => {
    expect(callback(a, b)).toBe(expected);
  });
}

describe("check same case", () => {
  describe("sameCase()", () => {
    testCallback(sameCase);
  });
  describe("sameCaseRegex()", () => {
    testCallback(sameCaseRegex);
  });
});
