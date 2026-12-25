import type { Tech } from "./stack.ts";

export const profile = {
  name: "Léo Sauvage",
  location: "Hauts-de-France",
  email: "sauvageleo1@gmail.com",
  website: "sauvagel.xyz",
  github: "https://github.com/Akayashuu",
  githubUsername: "Akayashuu",
};

export interface ProjectMeta {
  slug: string;
  tech: Tech[];
  alsoUses?: Tech[];
  link?: string;
  externalUrl?: string;
  image?: string;
  ecosystem?: { name: string; url?: string; tag: string }[];
  since?: string;
  visibility?: "public" | "private";
  license?: string;
}

export const projectMeta: ProjectMeta[] = [
  {
    slug: "enderbot",
    since: "2017",
    visibility: "private",
    tech: ["TypeScript", "Bun", "Go", "disgo", "PostgreSQL", "Prisma", "RabbitMQ", "Redis", "SvelteKit", "Docker"],
    alsoUses: ["Express", "tRPC", "Protobuf", "Socket.IO", "Zod", "Tailwind CSS", "Three.js", "Phaser", "Vite", "Vitest", "MinIO", "nginx", "Prometheus", "Grafana", "Loki", "Stripe", "Discord", "GitHub Actions"],
    externalUrl: "https://ender.gg",
    image: "/projects/enderbot.webp",
  },
  {
    slug: "ii-themes",
    since: "2026",
    visibility: "public",
    license: "GPL-3.0",
    tech: ["QML", "Quickshell", "GLSL", "Rust", "Bash", "Python", "Hyprland"],
    alsoUses: ["GTK4", "Linux", "Arch", "GitHub Actions"],
    link: "https://github.com/Akayashuu/ii-themes",
    image: "/projects/ii-themes.webp",
  },
  {
    slug: "shortcrew",
    since: "2026",
    visibility: "private",
    tech: ["TypeScript", "SvelteKit", "Bun"],
    externalUrl: "https://shortcrew.fr",
    image: "/projects/shortcrew.webp",
  },
  {
    slug: "karamon",
    since: "2026",
    visibility: "private",
    tech: ["Java", "Fabric", "Cobblemon", "Rust", "Svelte", "PostgreSQL", "Electron", "TypeScript", "Docker", "Cloudflare"],
    alsoUses: ["axum", "Tokio", "SQLx", "Preact", "Vite", "Vitest", "Gradle", "Minecraft", "Stripe", "GitHub Actions"],
    externalUrl: "https://karamon.fr",
    image: "/projects/karamon.webp",
    ecosystem: [
      { name: "Karamon-launcher", url: "https://github.com/vskstudio/Karamon-launcher", tag: "Launcher" },
    ],
  },
  {
    slug: "ganyu",
    since: "2025",
    visibility: "private",
    tech: ["TypeScript", "Go", "Bun", "disgo", "Rust", "PostgreSQL", "Prisma", "RabbitMQ", "Redis", "SvelteKit"],
    alsoUses: ["Express", "tRPC", "Protobuf", "Zod", "Tailwind CSS", "Vite", "Vitest", "axum", "Tokio", "SQLx", "Docker", "nginx", "Prometheus", "Stripe", "Discord", "GitHub Actions"],
    externalUrl: "https://ganyu.fr",
    image: "/projects/ganyu.webp",
  },
  {
    slug: "takt",
    since: "2026",
    visibility: "private",
    tech: ["Go", "ClickHouse", "PostgreSQL", "NATS", "Redis", "SvelteKit", "Bun", "OpenTelemetry", "Grafana", "Docker"],
    alsoUses: ["TypeScript", "PHP", "React", "Vue.js", "Angular", "SolidJS", "Astro", "Laravel", "Symfony", "WordPress", "Tailwind CSS", "Ent", "MinIO", "MCP", "Caddy", "Helm", "Prometheus", "Loki", "Tempo", "Vite", "Vitest", "Playwright", "GitHub Actions"],
    link: "https://github.com/orgs/vskstudio/repositories?q=takt",
    externalUrl: "https://taktlytics.com",
    image: "/projects/takt.webp",
    ecosystem: [
      { name: "@vskstudio/takt-core", url: "https://github.com/vskstudio/takt-core", tag: "SDK JS" },
      { name: "takt-core-php", url: "https://github.com/vskstudio/takt-core-php", tag: "SDK PHP" },
      { name: "takt-read", url: "https://github.com/vskstudio/takt-read", tag: "SDK API" },
      { name: "takt-react", url: "https://github.com/vskstudio/takt-react", tag: "React" },
      { name: "takt-vue", url: "https://github.com/vskstudio/takt-vue", tag: "Vue" },
      { name: "takt-svelte", url: "https://github.com/vskstudio/takt-svelte", tag: "Svelte" },
      { name: "takt-solid", url: "https://github.com/vskstudio/takt-solid", tag: "Solid" },
      { name: "takt-angular", url: "https://github.com/vskstudio/takt-angular", tag: "Angular" },
      { name: "takt-astro", url: "https://github.com/vskstudio/takt-astro", tag: "Astro" },
      { name: "takt-laravel", url: "https://github.com/vskstudio/takt-laravel", tag: "Laravel" },
      { name: "takt-symfony", url: "https://github.com/vskstudio/takt-symfony", tag: "Symfony" },
      { name: "takt-wordpress", url: "https://github.com/vskstudio/takt-wordpress", tag: "WordPress" },
      { name: "takt-examples", url: "https://github.com/vskstudio/takt-examples", tag: "Exemples" },
    ],
  },
  {
    slug: "herrscher",
    since: "2026",
    visibility: "public",
    license: "MIT",
    tech: ["Go", "gRPC", "NATS", "Bubble Tea", "Git", "Obsidian", "SSH", "Discord", "Linux", "Arch"],
    alsoUses: ["Rust", "Tauri", "Svelte", "TypeScript", "MCP", "OpenTelemetry", "Vite", "Vitest", "Playwright", "GitHub Actions"],
    link: "https://github.com/Herrscherd/herrscher",
    ecosystem: [
      { name: "herrscher-contracts", url: "https://github.com/Herrscherd/herrscher-contracts", tag: "Ports" },
      { name: "herrscher-transport", url: "https://github.com/Herrscherd/herrscher-transport", tag: "Transport" },
      { name: "herrscher-discord-gateway", url: "https://github.com/Herrscherd/herrscher-discord-gateway", tag: "Passerelle" },
      { name: "herrscher-telegram-gateway", url: "https://github.com/Herrscherd/herrscher-telegram-gateway", tag: "Passerelle" },
      { name: "herrscher-desktop", url: "https://github.com/Herrscherd/herrscher-desktop", tag: "App de bureau" },
      { name: "dctl", url: "https://github.com/Herrscherd/dctl", tag: "Client Discord" },
      { name: "herrscher-claude-backend", url: "https://github.com/Herrscherd/herrscher-claude-backend", tag: "Backend" },
      { name: "herrscher-codex-backend", url: "https://github.com/Herrscherd/herrscher-codex-backend", tag: "Backend" },
      { name: "herrscher-cursor-backend", url: "https://github.com/Herrscherd/herrscher-cursor-backend", tag: "Backend" },
      { name: "herrscher-grok-backend", url: "https://github.com/Herrscherd/herrscher-grok-backend", tag: "Backend" },
      { name: "herrscher-antigravity-backend", url: "https://github.com/Herrscherd/herrscher-antigravity-backend", tag: "Backend" },
      { name: "herrscher-pixellab-backend", url: "https://github.com/Herrscherd/herrscher-pixellab-backend", tag: "Backend" },
      { name: "herrscher-obsidian-memory", url: "https://github.com/Herrscherd/herrscher-obsidian-memory", tag: "Mémoire" },
      { name: "herrscher-llm-extractor", url: "https://github.com/Herrscherd/herrscher-llm-extractor", tag: "Mémoire" },
      { name: "herrscher-orchestrator", url: "https://github.com/Herrscherd/herrscher-orchestrator", tag: "Politique" },
      { name: "herrscher-superset-skills", url: "https://github.com/Herrscherd/herrscher-superset-skills", tag: "Playbooks" },
      { name: "herrscher-github-forge", url: "https://github.com/Herrscherd/herrscher-github-forge", tag: "Forge" },
      { name: "herrscher-mail", url: "https://github.com/Herrscherd/herrscher-mail", tag: "Connecteur" },
      { name: "herrscher-calendar", url: "https://github.com/Herrscherd/herrscher-calendar", tag: "Connecteur" },
      { name: "herrscher-rclone-drive", url: "https://github.com/Herrscherd/herrscher-rclone-drive", tag: "Connecteur" },
      { name: "herrscher-jev-compactor", url: "https://github.com/Herrscherd/herrscher-jev-compactor", tag: "Contexte" },
    ],
  },
  {
    slug: "naht",
    since: "2026",
    visibility: "public",
    license: "MIT / Apache 2.0",
    tech: ["Rust", "Luau", "SQLite", "Svelte"],
    alsoUses: ["axum", "Tokio", "Roblox", "Vite", "Vitest", "GitHub Actions"],
    link: "https://github.com/vskstudio/naht",
    externalUrl: "https://naht.dev",
    image: "/projects/naht.webp",
  },
  {
    slug: "gewebe",
    since: "2026",
    visibility: "public",
    license: "MIT",
    tech: ["Java", "TypeScript", "Bun", "Minecraft", "Fabric"],
    alsoUses: ["Gradle", "Preact", "GitHub Actions"],
    link: "https://github.com/Akayashuu/gewebe",
    image: "/projects/gewebe.webp",
  },
  {
    slug: "imagebank",
    since: "2026",
    visibility: "public",
    license: "MIT",
    tech: ["Rust", "axum", "SQLite", "MCP", "Tokio"],
    alsoUses: ["GitHub Actions"],
    link: "https://github.com/Akayashuu/imagebank",
    ecosystem: [
      { name: "herrscher-imagebank", url: "https://github.com/Herrscherd/herrscher-imagebank", tag: "Connecteur" },
    ],
  },
];
