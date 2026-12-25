import { writeFileSync } from "node:fs";
import * as brands from "simple-icons";
import { iconId, techs, type Tech } from "../src/lib/data/stack.ts";

const SHEET = "static/tech.svg";

const SLUGS: Partial<Record<Tech, string>> = {
  Java: "openjdk",
  SvelteKit: "svelte",
  disgo: "discord",
  QML: "qt",
  GLSL: "opengl",
  Bash: "gnubash",
  SolidJS: "solid",
  "React Native": "react",
  GTK4: "gtk",
  axum: "tokio",
  MCP: "modelcontextprotocol",
  Arch: "archlinux",
  NATS: "natsdotio",
  Loki: "grafana",
  Tempo: "grafana",
  "Vue.js": "vuedotjs",
  "Three.js": "threedotjs",
  "Socket.IO": "socketdotio",
};

const FALLBACK = "M7 7h10v10H7z";

const pathBySlug = new Map(Object.values(brands).map(({ slug, path }) => [slug, path]));
const slugOf = (tech: Tech) => SLUGS[tech] ?? tech.toLowerCase().replace(/[^a-z0-9]/g, "");
const withoutLogo = techs.filter((tech) => !pathBySlug.has(slugOf(tech)));

const symbols = techs.map(
  (tech) =>
    `<symbol id="${iconId(tech)}" viewBox="0 0 24 24"><path d="${pathBySlug.get(slugOf(tech)) ?? FALLBACK}"/></symbol>`,
);

writeFileSync(SHEET, `<svg xmlns="http://www.w3.org/2000/svg">${symbols.join("")}</svg>\n`);
console.log(`${SHEET}: ${techs.length} icônes, sans logo : ${withoutLogo.join(", ")}`);
