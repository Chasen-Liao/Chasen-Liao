import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const root = new URL("../", import.meta.url);

test("README stats use two local SVGs with light and dark themes", () => {
  const readme = readFileSync(new URL("README.md", root), "utf8");
  const sources = [...readme.matchAll(/<img\b[^>]*\bsrc="(\.\/assets\/stats\/[^"]+)"/g)]
    .map(([, src]) => src);

  assert.deepEqual(sources, ["./assets/stats/overview.svg", "./assets/stats/languages.svg"]);
  for (const src of sources) {
    const svg = readFileSync(new URL(src, root), "utf8").trim();
    assert.match(svg, /^<svg\b[\s\S]*<\/svg>$/, src);
    assert.match(svg, /@media\s*\(prefers-color-scheme:\s*dark\)/, src);
    assert.doesNotMatch(svg, /Something went wrong/i, src);
  }
});

test("language segments and legend use matching pink shades", () => {
  const svg = readFileSync(new URL("assets/stats/languages.svg", root), "utf8");
  const bars = [...svg.matchAll(/data-testid="lang-progress"[^>]*fill="([^"]+)"/g)];
  const dots = [...svg.matchAll(/<circle\b[^>]*fill="([^"]+)"/g)];
  assert.equal(bars[0]?.[1], "#9b225b");
  assert.deepEqual(bars.map(match => match[1]), dots.map(match => match[1]));
});
