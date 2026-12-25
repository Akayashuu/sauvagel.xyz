export const families = {
  languages: [
    "TypeScript", "Go", "Rust", "Java", "PHP", "Kotlin", "Luau", "QML", "GLSL", "Python", "Bash",
  ],
  interfaces: [
    "Svelte", "SvelteKit", "React", "Vue.js", "Angular", "SolidJS", "Astro", "Preact",
    "React Native", "Tailwind CSS", "Three.js", "Phaser", "Electron", "Tauri", "GTK4", "Bubble Tea",
  ],
  servers: [
    "Bun", "Express", "tRPC", "gRPC", "Protobuf", "Socket.IO", "Zod", "axum", "Tokio", "disgo",
    "MCP", "Stripe", "Symfony", "Laravel", "WordPress", "PrestaShop",
  ],
  data: [
    "PostgreSQL", "Prisma", "Ent", "SQLx", "SQLite", "ClickHouse", "Redis", "RabbitMQ", "NATS", "MinIO",
  ],
  operations: [
    "Docker", "Helm", "nginx", "Caddy", "Cloudflare", "GitHub Actions", "Git", "SSH", "Linux", "Arch",
    "OpenTelemetry", "Prometheus", "Grafana", "Loki", "Tempo", "Vite", "Vitest", "Playwright", "Gradle",
  ],
  platforms: [
    "Discord", "Minecraft", "Fabric", "Cobblemon", "Roblox", "Hyprland", "Quickshell", "Obsidian",
  ],
} as const;

export type Family = keyof typeof families;
export type Tech = (typeof families)[Family][number];

export const familyNames = Object.keys(families) as Family[];
export const techs = Object.values(families).flat() as Tech[];

export const iconId = (tech: Tech) => tech.toLowerCase().replace(/[^a-z0-9]+/g, "-");
