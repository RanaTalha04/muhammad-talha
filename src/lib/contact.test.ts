import { describe, expect, it } from "vitest";
import { isBot, validate } from "@/lib/contact";

describe("contact form", () => {
  it("treats a filled honeypot as a bot and an empty one as a person", () => {
    expect(isBot("http://spam.example")).toBe(true);
    expect(isBot("")).toBe(false);
    expect(isBot("   ")).toBe(false);
  });

  it("validates name, email and message", () => {
    expect(validate({ name: "", email: "x", message: "hi" })).toEqual({
      name: expect.any(String),
      email: expect.any(String),
      message: expect.any(String),
    });
    expect(validate({ name: "Ali", email: "ali@example.com", message: "Hello, about a role" })).toEqual({});
  });
});
