import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);

test("README stats use two local SVGs with light and dark themes", () => {
  const readme = readFileSync(new URL("README.md", root), "utf8");
  const stats = readme.split(/^## Stats\r?$/m)[1]?.split(/^#{1,3} /m)[0] ?? "";
  const sources = [...stats.matchAll(/<(?:img|source)\b[^>]*\b(?:src|srcset)="([^"]+)"/g)]
    .map(([, src]) => src);

  assert.deepEqual(sources, ["./assets/stats/overview.svg", "./assets/stats/languages.svg"]);
  for (const src of sources) {
    const svg = readFileSync(new URL(src, root), "utf8").trim();
    assert.match(svg, /^<svg\b[\s\S]*<\/svg>$/, src);
    assert.match(svg, /@media\s*\(prefers-color-scheme:\s*dark\)/, src);
    assert.doesNotMatch(svg, /Something went wrong/i, src);
  }
});
