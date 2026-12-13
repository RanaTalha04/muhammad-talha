#!/usr/bin/env node
import { readFileSync } from "node:fs";
import { resolve, USAGE } from "../lib.js";

const result = resolve(process.argv.slice(2));

if (result.help) {
  console.log(USAGE);
} else if (result.version) {
  console.log(JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8")).version);
} else if (result.print) {
  console.log(result.print);
} else if (result.error) {
  console.error(`${result.error}\n\n${USAGE}`);
  process.exitCode = 2;
} else {
  try {
    const res = await fetch(result.url, { headers: { Accept: "text/markdown" } });
    if (res.status === 404) {
      console.error(`Not found: ${result.url}\nRun "npx talhashahid projects" to list project slugs.`);
      process.exitCode = 1;
    } else if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    } else if (/text\/html/i.test(res.headers.get("content-type") ?? "")) {
      throw new Error("the site returned HTML instead of Markdown");
    } else {
      process.stdout.write(await res.text());
    }
  } catch (err) {
    console.error(`Could not reach ${result.url}: ${err.message}`);
    process.exitCode = 1;
  }
}
