import { describe, expect, it } from "vitest";
import { counterText, visibleRange } from "@/lib/carousel";

describe("carousel counter", () => {
  it("uses the visible slides and the real total", () => {
    const r = visibleRange([0, 1, 2], 5);
    expect(r).toEqual({ first: 1, last: 3, total: 5 });
    expect(counterText(r)).toEqual({ range: "01–03", total: "05", spoken: "Showing projects 1 to 3 of 5" });
  });

  it("handles one visible slide and the last page", () => {
    expect(counterText(visibleRange([4], 5))).toEqual({ range: "05", total: "05", spoken: "Showing project 5 of 5" });
    expect(visibleRange([3, 4], 5)).toEqual({ first: 4, last: 5, total: 5 });
  });

  it("falls back before Embla has measured", () => {
    expect(visibleRange([], 4)).toEqual({ first: 1, last: 1, total: 4 });
  });
});
