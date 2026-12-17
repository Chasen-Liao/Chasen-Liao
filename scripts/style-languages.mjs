import { readFileSync, writeFileSync } from "node:fs";

// The stats renderer uses GitHub language colors for both the bar and its legend.
const path = new URL("../assets/stats/languages.svg", import.meta.url);
const palette = ["#9b225b", "#d23879", "#ef6397", "#fa90b6", "#ffb4ce", "#ffdae7"];
// Leave room for long labels such as "Jupyter Notebook" in the first column.
const svg = readFileSync(path, "utf8").replace('translate(150, 0)', 'translate(164, 0)');
let bars = 0;
let dots = 0;
const styled = svg.replace(/<rect\s+[^>]*data-testid="lang-progress"[^>]*>|<circle\s+[^>]*>/g, tag => {
  const color = palette[tag.startsWith("<rect") ? bars++ : dots++];
  if (!/fill="#[\da-f]+"/i.test(tag)) throw new Error("Missing language color");
  return tag.replace(/fill="#[\da-f]+"/i, `fill="${color}"`);
});
if (!bars || bars !== dots || bars > palette.length) {
  throw new Error(`Unexpected language chart: ${bars} bars and ${dots} dots`);
}
writeFileSync(path, styled);
