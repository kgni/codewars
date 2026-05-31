import { describe, expect, it } from "vitest";
import {
  cookie,
  cookieInlineObject,
  cookieObject,
  cookieSwitch,
  cookieTernary,
} from "./who_ate_the_cookie";

function testCallback(callback: (param: unknown) => string) {
  let result = (input: string) => `Who ate the last cookie? It was ${input}!`;

  it.for([
    // String - Zach
    { input: "string", theSinner: "Zach" },
    { input: "", theSinner: "Zach" },
    { input: 2 + "2", theSinner: "Zach" },

    // Numbers - Monica
    { input: 20, theSinner: "Monica" },
    { input: 20.2, theSinner: "Monica" },

    // !String and !Numbers - the dog
    { input: undefined, theSinner: "the dog" },
    { input: null, theSinner: "the dog" },
    { input: false, theSinner: "the dog" },
    { input: true, theSinner: "the dog" },
  ])(`$input -> ${result(`$theSinner`)}`, ({ input, theSinner }) => {
    expect(callback(input)).toBe(
      `Who ate the last cookie? It was ${theSinner}!`,
    );
  });
}

describe("Who ate the cookie?", () => {
  describe("cookie()", () => {
    testCallback(cookie);
  });

  describe("cookieTernary()", () => {
    testCallback(cookieTernary);
  });

  describe("cookieTernary()", () => {
    testCallback(cookieSwitch);
  });
  describe("cookieObject()", () => {
    testCallback(cookieObject);
  });
  describe("cookieInlineObject()", () => {
    testCallback(cookieInlineObject);
  });
});
