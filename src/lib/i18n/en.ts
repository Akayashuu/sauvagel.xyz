export const en = {
  home: {
    project: "Projects",
    work: "Work",
    education: "Education",
    stack: "Stack, by number of projects",
    families: {
      languages: "Languages",
      interfaces: "Interfaces",
      servers: "Servers",
      data: "Data",
      operations: "Infrastructure and tools",
      platforms: "Platforms",
    },
    blog: "Blog",
    themesFrom: "Themes, taken from",
    theme: "Theme",
    nextTheme: "T next theme",
    site: "Site",
    code: "Code",
    sourcePublic: "public code",
    sourcePrivate: "private code",
    since: "since",
    preview: "Preview of",
  },
  experience: {
    items: [
      {
        company: "VSK Studio",
        role: "CEO & Co-founder",
        period: "2025 to now",
        description: [
          "CEO and co-founder of a custom web development studio",
          "Modern websites and web apps for clients (React, TypeScript, Docker)",
          "End-to-end project ownership: design, development, deployment and maintenance",
          "Leading the business, strategy and client relationships",
        ],
      },
      {
        company: "Green Ideas",
        role: "Full Stack & Mobile / DevOps",
        period: "2024 to 2025",
        description: [
          "Built custom PrestaShop modules for e-commerce clients",
          "Shipped a cross-platform mobile app in React Native",
          "Wrote native Android modules in Kotlin for solar inverter monitoring",
          "Built web interfaces with Vue.js",
          "Handled deployment and containerization with Docker",
          "Bug fixing, maintenance, and managing evolutions on existing codebases",
        ],
      },
      {
        company: "CH de Calais",
        role: "Full Stack Developer",
        period: "4 months",
        description: [
          "Built a test generator app from scratch for an EAI server (both frontend and backend)",
          "Maintained and improved a Symfony app for account management",
          "Handled deployment to production",
        ],
      },
    ],
  },
  projects: {
    items: [
      {
        name: "Enderbot",
        tagline: "Discord RPG bot, 6000+ cards",
        description:
          "An advanced Discord RPG bot combining exploration, card collection (6000+ cards from games, anime & manga), economy, crafting, and multiplayer warfare. A Bun monorepo: a Go Discord gateway (disgo) running every shard, a TypeScript core linked over RabbitMQ and protobuf, Prisma on PostgreSQL, Redis, and a SvelteKit + Tailwind dashboard. Free-to-play, running since 2017.",
        details: {
          features: [
            "Over 6,000 collectible cards from video games, anime, and manga",
            "RPG mechanics: hero leveling, item crafting, building systems",
            "Exploration across multiple locations and biomes",
            "Organization system: team up with other players and compete on leaderboards",
            "Economy, war map, and competitive rankings",
            "SvelteKit + Tailwind dashboard with logs, leaderboard, library, and server stats",
            "Public API at ender.gg, deployed with Docker",
            "Go Discord gateway (disgo): every shard in one process, linked to the TypeScript core over RabbitMQ and protobuf",
            "Dungeons, quests and pets, with a 3D organization island (three.js) on the dashboard",
            "Bun monorepo with Prisma, PostgreSQL and Redis, observability with Prometheus, Grafana and Loki",
          ],
        },
      },
      {
        name: "ii-themes",
        tagline: "29 animated themes for Hyprland",
        description:
          "One command changes the whole illogical-impulse desktop: wallpaper, bar, panels, notifications, lock screen, terminal and applications. Every scene is drawn live by the shell, pixel by pixel, with no video and no picture. cryptobar, written in Rust, shows crypto prices in the bar, the terminal and a GTK4 window.",
        details: {
          features: [
            "29 themes, each with its own landscape, clock, workspaces and gauges",
            "Memory shapes the relief, the processor sets the speed, and characters walk from one machine to the next",
            "Scenes written in QML and GLSL shaders",
            "kitty, starship, fuzzel and GTK applications follow the theme",
            "The kit is compiled in a copy of the shell before anything is published: what does not work with your version is left out",
            "It reinstalls itself after every illogical-impulse update, and one command puts the original files back",
            "cryptobar built in: prices, curve and alerts in the bar, read-only portfolio, no API key",
            "Personal themes and extensions, created from a template",
          ],
        },
      },
      {
        name: "ShortCrew",
        tagline: "Site rewrite, 3 times faster",
        description:
          "The rewrite of the shortcrew.fr site, done for ShortCrew: same pages, new foundations in SvelteKit and TypeScript. On mobile, the main picture shows in 1.3 s instead of 4.4 s.",
        details: {
          features: [
            "Same pages and same addresses as before",
            "Pages prerendered with SvelteKit",
            "Site in French and English",
          ],
          benchmark: {
            items: [
              {
                label: "Main picture displayed",
                before: { display: "4.4 s", share: 1.0 },
                after: { display: "1.3 s", share: 0.3 },
              },
              {
                label: "Downloaded weight",
                before: { display: "3.2 MB", share: 1.0 },
                after: { display: "0.55 MB", share: 0.17 },
              },
              {
                label: "Lighthouse performance score, out of 100",
                before: { display: "82", share: 0.82 },
                after: { display: "99", share: 0.99 },
              },
            ],
            note: "Home page, Lighthouse mobile on simulated slow 4G, medians of 7 runs, 23 December 2026.",
          },
        },
      },
      {
        name: "Karamon",
        tagline: "French-speaking Minecraft Cobblemon server",
        description:
          "A French-speaking Minecraft Cobblemon (Pokémon in Minecraft) server, built end to end: seven in-house Fabric mods in Java on top of Cobbleverse, an Electron launcher that installs everything in one click, the karamon.fr site with a wiki and a shop, and Rust services around the game for administration and observability. Several worlds: a protected spawn, a resources world reset every night and a permanent adventure map with 48 locations.",
        details: {
          features: [
            "About 280,000 lines of Java across seven Fabric mods and around a hundred gameplay modules",
            "K menu: profile, quests, battle pass, guilds and territories, ranked seasons, leaderboards and shop",
            "Legendary raids, auction house, seasonal events and script-generated Pokémon skins",
            "Resources world reset daily, permanent adventure map with per-player loot in every chest",
            "Rust admin panel (axum, sqlx) that drives the Minecraft container through the Docker API",
            "Cross-platform Electron launcher with auto-updates and Discord Rich Presence",
            "Bilingual prerendered Svelte site, Markdown wiki and a Rust API for the Stripe shop",
          ],
          ecosystemNote:
            "The server and its mods are private, the launcher is open source.",
        },
      },
      {
        name: "Ganyu.fr",
        tagline: "Discord community bot",
        description:
          "A Discord bot for community management, with a Go Discord gateway (disgo) and a TypeScript core on Bun linked over RabbitMQ, Prisma and PostgreSQL: leveling with automatic role rewards, economy and weighted draws, mini-games and poker as a Discord Activity, tickets, moderation, and custom welcome messages. SvelteKit dashboard, all deployed with Docker.",
        details: {
          features: [
            "Leveling system with XP from text and voice activity",
            "Automatic role assignment at level milestones",
            "Economy with daily/hourly rewards and server leaderboards",
            "Weighted draws for rare roles and rewards",
            "Mini-games in Discord and the Arcade: Texas Hold'em poker as a Discord Activity, real-time WebSocket lobby",
            "Moderation tools: logging, auto-roles, welcome/farewell messages",
            "Go gateway (disgo) for every shard, TypeScript core on Bun, Prisma + PostgreSQL",
            "Custom bots for PRO servers: a Rust orchestrator runs one Docker container per server with its own token",
            "SvelteKit + Tailwind dashboard at ganyu.fr with real-time stats",
          ],
        },
      },
      {
        name: "Takt",
        tagline: "Privacy-friendly, self-hosted web analytics",
        description:
          "A privacy-friendly, self-hosted web analytics platform, our alternative to Plausible. A Go core with ClickHouse for events and Postgres for relational data, a NATS JetStream ingestion pipeline, and a SvelteKit dashboard. No cookies, no personal data, GDPR-compliant with no consent banner. The core is private, but the whole ecosystem (SDKs, framework integrations) is open-source, and a remote MCP server with OAuth 2.1 is built into the API.",
        details: {
          features: [
            "Privacy by design: no cookies, no PII, GDPR-compliant with no consent banner",
            "Tracking script < 6 KB, 100% server-side enrichment",
            "Go core: HTTP ingestion → NATS JetStream → worker → ClickHouse",
            "AI visibility: traffic referred by assistants and AI crawler visits, verified by IP",
            "Postgres + Ent for relational data, organizations & RBAC, session + OAuth/OIDC auth (Argon2id), passkeys and TOTP",
            "Conversion goals and funnels, cluster mode (HRW sharding + KEDA autoscaling)",
            "OpenTelemetry observability → Prometheus / Grafana / Tempo / Loki",
            "SvelteKit dashboard built with Bun and embedded in the Go binary, Docker Compose or Helm deployment",
            "Open-source ecosystem: JS (@vskstudio/takt-core), PHP and read API SDKs, React/Vue/Svelte/Solid/Angular/Astro wrappers, Laravel/Symfony and a WordPress plugin",
          ],
        },
      },
      {
        name: "Herrscher",
        tagline: "Fleets of AI agents that survive a restart",
        description:
          "A self-hosted Go daemon that runs fleets of coding agents: every session is a channel, an agent and its own git worktree, supervised and restarted on its own, with persistent memory in an Obsidian vault recalled before every turn. Agents delegate work to each other across model vendors, and you drive them from Discord, from the terminal, or from your own gateway.",
        details: {
          features: [
            "Durable sessions: a channel, an agent, an isolated worktree, resumed from the backend's own token after a restart",
            "Persistent memory in an Obsidian vault, shared per project and private per agent, recalled before every turn",
            "Opt-in consolidation of a session's work into memory nodes, with aging, semantic merge and reversible archiving",
            "Multi-agent delegation across vendors: one run mixes Claude, Codex and Cursor",
            "Terminal UI with live tabs, images over the kitty protocol or sixel depending on what the terminal supports, degrading silently",
            "Plugins compiled into the binary, xcaddy style: every change to the composition is a transaction that restores the tree when the build refuses",
            "Cross-backend skills, one SKILL.md per playbook",
          ],
          ecosystemNote:
            "The daemon and all its official plugins are public: gateways, backends, memory, conversation policy.",
        },
      },
      {
        name: "Naht",
        tagline: "Filesystem ↔ Roblox Studio sync in Rust",
        description:
          "A Rust filesystem-sync tool for Roblox Studio: it keeps your code on disk and your Studio session in lockstep in both directions at once, and when both sides change the same script it does a real 3-way merge instead of silently overwriting your work. A from-scratch alternative to Rojo and Argon, built around their failure modes.",
        details: {
          features: [
            "Bidirectional sync is the core design: a failed write pauses one path, never kills the session",
            "Real 3-way merge with a persisted base; unmergeable conflicts get git-style markers and freeze the path until resolved",
            "Last-sync state persisted to SQLite: restarts and reconnects re-diff safely instead of re-clobbering",
            "Convention over configuration; naht init --from-rojo migrates an existing project",
            "Unsyncable properties (CSG, MeshId…) are detected and reported, never silently dropped",
            "Localhost daemon + MessagePack protocol, CLI, Luau Studio plugin",
            "Animated Svelte documentation site; the Rust side is covered by tests",
          ],
        },
      },
      {
        name: "Gewebe",
        tagline: "HTML interfaces for Java, without a browser",
        description:
          "A Java library that lays out HTML and CSS, runs the JavaScript or TypeScript of the page and draws the result. No Chromium, no WebView. It makes images, and a Fabric mod turns pages into Minecraft screens.",
        details: {
          features: [
            "Flex, grid, tables, sticky positioning, variables, calc(), :has(), transitions and @keyframes",
            "Fields, selects, check boxes, dialogs, selection and clipboard",
            "DOM, events, modules, promises and localStorage: Preact runs unmodified",
            "Scripts run on Bun, in a process of their own",
            "A core with no dependency at all, which draws on any surface",
            "Fabric mod: screens and HUD written in a resource pack, read again with F5",
            "Tested on Linux, Windows and macOS",
          ],
        },
      },
      {
        name: "ImageBank",
        tagline: "Local bank for generated images",
        description:
          "Every image is stored once, by its SHA-256, with how it was made (generator, model, prompt, seed) and what you think of it (status, rating, tags). Three doors on the same library: a command line, an HTTP API on a Unix socket and an MCP server so agents can search, add and review.",
        details: {
          features: [
            "Content-addressed storage: an image imported twice exists once",
            "Generator, model, prompt, seed and parameters kept with every image",
            "Status, rating, tags and note, with a journal of every change",
            "Command line with JSON output for scripts",
            "HTTP API on an owner-only Unix socket",
            "MCP server to search, look at, add and review from an agent",
          ],
        },
      },
    ],
  },
  education: {
    items: [
      {
        degree: "Bachelor in web dev",
        school: "Efficom, Lille",
        period: "2024 to 2025",
      },
      {
        degree: "Computer science",
        school: "Université du Littoral Côte d'Opale, Calais",
        period: "2023 to 2024",
      },
      {
        degree: "BTS SIO (SLAM)",
        school: "Lycée Jean Bart, Dunkerque",
        period: "2021 to 2023",
      },
    ],
  },
  projectPage: {
    benchmark: "Performance",
    before: "before",
    after: "after",
    license: "License",
    features: "Features",
    techStack: "Stack",
    architecture: "Architecture",
    tags: {
      Passerelle: "Gateway",
      "App de bureau": "Desktop app",
      "Client Discord": "Discord client",
      Mémoire: "Memory",
      Politique: "Policy",
      Connecteur: "Connector",
      Contexte: "Context",
      Exemples: "Examples",
      "SDK JS": "JS SDK",
      "SDK PHP": "PHP SDK",
      "SDK API": "API SDK",
    },
    since: "Since",
    ecosystem: "Open-source ecosystem",
  },
  ui: {
    notFound: "This page does not exist.",
    scrollHint: "Swipe the diagram to explore it",
    essentials: "The essentials",
  },
  blog: {
    title: "Field notes",
    subtitle:
      "What I learn in production: rewrites, performance profiles, and the decisions that had to be undone.",
    back: "Back to the blog",
    minutes: "min read",
    contents: "Contents",
    project: "Project",
  },
  footer: {
    privacy: "Privacy",
  },
  privacy: {
    title: "Privacy",
    updated: "Last updated: July 30, 2026",
    intro:
      "This personal site collects the bare minimum. No advertising, no third-party trackers, no consent-requiring cookies.",
    cookiesTitle: "Cookies",
    cookies:
      "The site sets no advertising cookies and no third-party trackers. No consent banner is therefore required.",
    analyticsTitle: "Audience measurement",
    analytics:
      "Traffic is measured with Takt, a cookieless, self-hosted analytics solution. No cookie or identifier is stored on your device, and no cross-site tracking is possible.",
    ip:
      "Your IP address is used only transiently, to derive your country and compute an anonymous visit identifier (hashed with a key rotated every day), then immediately discarded, never stored. Your browser's “Do Not Track” signal is respected.",
    rightsTitle: "Contact & rights",
    rights:
      "For any question or to exercise your rights (access, rectification, erasure), email me at",
  },
  profile: {
    title: "Full Stack Developer",
    description:
      "Léo Sauvage, full stack developer: TypeScript, Go, Rust, Svelte and distributed systems. Projects, work and blog.",
  },
};
