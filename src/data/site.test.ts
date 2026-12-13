import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { site } from "@/data/site";

describe("Urdu name font subset", () => {
  it("index.html loads Noto Nastaliq Urdu with every glyph of the Urdu name", () => {
    const html = readFileSync(join(__dirname, "..", "..", "index.html"), "utf8");
    const href = html.match(/href="(https:\/\/fonts\.googleapis\.com\/css2\?family=Noto\+Nastaliq\+Urdu[^"]+)"/)![1];
    const text = decodeURIComponent(new URL(href.replace(/&amp;/g, "&")).searchParams.get("text")!);
    for (const ch of site.nameUrdu.replace(/\s/g, "")) expect(text).toContain(ch);
  });
});
