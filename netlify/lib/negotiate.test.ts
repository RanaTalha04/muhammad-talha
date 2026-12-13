import { describe, expect, it } from "vitest";
import { markdownPathFor, wantsMarkdown } from "./negotiate";

describe("wantsMarkdown", () => {
  it.each([
    ["text/markdown", true],
    ["text/markdown, text/html", true],
    ["text/html;q=0.9, text/markdown", true],
    ["text/markdown;q=0.5, text/html", false],
    ["text/markdown;q=0", false],
    ["text/html", false],
    ["*/*", false],
    ["text/html,application/xhtml+xml,*/*;q=0.8", false],
    [null, false],
  ])("Accept %s -> %s", (accept, expected) => {
    expect(wantsMarkdown(accept)).toBe(expected);
  });
});

describe("markdownPathFor", () => {
  it.each([
    ["/", "/index.md"],
    ["/projects", "/projects/index.md"],
    ["/projects/", "/projects/index.md"],
    ["/projects/lecture-chat", "/projects/lecture-chat/index.md"],
    ["/llms.txt", null],
    ["/assets/index-abc.js", null],
    ["/index.md", null],
  ])("%s -> %s", (path, expected) => {
    expect(markdownPathFor(path)).toBe(expected);
  });
});
