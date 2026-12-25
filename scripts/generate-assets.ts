import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { drawBlackHole, levelOf, LINES, rampBetween } from "../src/lib/black-hole.ts";
import { posts } from "../src/lib/data/posts.ts";
import { projectMeta } from "../src/lib/data/profile.ts";
import { fr } from "../src/lib/i18n/fr.ts";

const SCRATCH = process.argv[2];
if (!SCRATCH) throw new Error("usage: bun scripts/generate-assets.ts <dossier contenant geist-mono.ttf>");

const CARD = "#050505";
const TEXT = "#f5f5f5";
const SOFT = "#9a9a9a";
const ACCENT = [232, 232, 232];
const WIDTH = 1200;
const HEIGHT = 630;
const GRAIN = 4;
const FONT_SIZE = 30;
const LINE = 48;
const MARGIN = 64;
const TITLE_CHARS = 44;

const escape = (text: string) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const cssColour = ([r, g, b]: number[]) => `rgb(${r},${g},${b})`;

const pixel = (x: number, y: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="1" height="1" fill="${fill}"/>`;

function blackHole(): string {
  const { hole, cells } = drawBlackHole(WIDTH / GRAIN, 0.62);
  const outer = rampBetween([5, 5, 5], ACCENT);
  const inner = rampBetween([0, 0, 0], ACCENT);
  return [
    ...hole.map(({ x, y }) => pixel(x, y, "#000")),
    ...cells.flatMap((cell) => {
      const level = levelOf(cell, 0);
      if (level <= 0) return [];
      return pixel(cell.x, cell.y, cssColour((cell.inside ? inner : outer)[level]));
    }),
  ].join("");
}

const BACKDROP = `<g shape-rendering="crispEdges" transform="translate(0 ${(HEIGHT - LINES * GRAIN) / 2}) scale(${GRAIN})">${blackHole()}</g>`;

function wrap(text: string): string[] {
  const lines = [""];
  for (const word of text.split(" ")) {
    const candidate = `${lines[lines.length - 1]} ${word}`.trim();
    if (candidate.length <= TITLE_CHARS) lines[lines.length - 1] = candidate;
    else lines.push(word);
  }
  return lines;
}

function card(title: string, subtitle: string): string {
  const row = (text: string, y: number, fill: string) =>
    `<text x="${MARGIN}" y="${y}" fill="${fill}" stroke="${CARD}" stroke-width="12" stroke-linejoin="round" paint-order="stroke">${escape(text)}</text>`;
  const titles = wrap(title);
  const first = MARGIN + FONT_SIZE * 0.8;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" font-family="Geist Mono" font-size="${FONT_SIZE}">
<rect width="${WIDTH}" height="${HEIGHT}" fill="${CARD}"/>${BACKDROP}
${titles.map((text, index) => row(text, first + index * LINE, TEXT)).join("")}
${row(subtitle, first + titles.length * LINE, SOFT)}
${row("sauvagel.xyz", HEIGHT - MARGIN, TEXT)}
</svg>`;
}

const MARK = [
  "................",
  "................",
  ".....######.....",
  "...##......##...",
  "..##........##..",
  "..#..........#..",
  ".#............#.",
  ".#............#.",
  ".#............#.",
  "################",
  ".##############.",
  "..#..........#..",
  "..##........##..",
  "...##......##...",
  ".....######.....",
  "................",
];

const markPixels = MARK.flatMap((row, y) =>
  [...row].flatMap((dot, x) => (dot === "#" ? pixel(x, y, cssColour(ACCENT)) : [])),
).join("");

const mark = (ground: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" width="32" height="32" shape-rendering="crispEdges" role="img" aria-label="Léo Sauvage">${ground}${markPixels}</svg>`;

const ICON = mark(`<rect width="16" height="16" fill="${CARD}"/>`);

function render(svg: string, out: string, options: string[] = []) {
  const source = `${SCRATCH}/svg/${out.replace(/\W+/g, "-")}.svg`;
  writeFileSync(source, svg);
  execFileSync("resvg", ["--use-font-file", `${SCRATCH}/geist-mono.ttf`, ...options, source, out]);
  console.log(out);
}

mkdirSync(`${SCRATCH}/svg`, { recursive: true });
mkdirSync("static/og", { recursive: true });

writeFileSync("static/logo.svg", mark(""));
writeFileSync("src/lib/assets/favicon.svg", ICON);
for (const [size, out] of [
  [32, "src/lib/assets/favicon.png"],
  [180, "src/lib/assets/icon-180.png"],
  [192, "static/icon-192.png"],
  [512, "static/icon-512.png"],
] as const) {
  render(ICON, out, ["--width", String(size), "--height", String(size)]);
}

render(card("Léo Sauvage", fr.profile.title), "static/og/home.png");
render(card(fr.blog.title, "Léo Sauvage"), "static/og/blog.png");
projectMeta.forEach(({ slug }, index) => {
  const { name, tagline } = fr.projects.items[index];
  render(card(name, tagline), `static/og/${slug}.png`);
});
for (const { meta, fr: content } of posts) {
  render(card(content.title, "Léo Sauvage"), `static/og/blog-${meta.slug}.png`);
}
