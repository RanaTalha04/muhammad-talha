import { describe, expect, it } from "vitest";
import { resolve, SITE } from "./lib.js";

describe("talhashahid CLI", () => {
  it.each([
    [[], { url: `${SITE}/index.md` }],
    [["about"], { url: `${SITE}/about/index.md` }],
    [["projects"], { url: `${SITE}/projects/index.md` }],
    [["contact"], { url: `${SITE}/contact/index.md` }],
    [["project", "lecture-chat"], { url: `${SITE}/projects/lecture-chat/index.md` }],
    [["llms"], { url: `${SITE}/llms.txt` }],
    [["resume"], { print: `${SITE}/resumes/Muhammad_Talha_Resume.pdf` }],
    [["--help"], { help: true }],
    [["-v"], { version: true }],
  ])("%j -> %j", (args, expected) => {
    expect(resolve(args)).toEqual(expected);
  });

  it("rejects a missing or unsafe slug and unknown commands", () => {
    expect(resolve(["project"]).error).toBeDefined();
    expect(resolve(["project", "../etc"]).error).toBeDefined();
    expect(resolve(["nope"]).error).toMatch(/Unknown command/);
  });
});
