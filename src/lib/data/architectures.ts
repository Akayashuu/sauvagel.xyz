import type { Locale } from "#lib/i18n/index.ts";
import { tidy } from "#lib/tidy.ts";

export interface DiagramNode {
  id: string;
  label: string;
  note?: string;
  group?: string;
  accent?: boolean;
}

export interface DiagramEdge {
  from: string | string[];
  to: string | string[];
  label?: string;
  mutual?: boolean;
}

export interface Diagram {
  columns: { title: string; nodes: DiagramNode[] }[];
  edges: DiagramEdge[];
}

export interface Architecture {
  caption: string;
  diagram: Diagram;
  journey: { title: string; steps: string[] };
}

type Say = (fr: string, en: string) => string;

function bilingual(describe: (say: Say) => Architecture): Record<Locale, Architecture> {
  return { fr: tidy(describe((fr) => fr)), en: describe((_, en) => en) };
}

export const architectures: Record<string, Record<Locale, Architecture>> = {
  enderbot: bilingual((say) => ({
    caption: say(
      "Toutes les règles du jeu vivent dans core. La passerelle Go ne fait que parler à Discord, le site et l'activité ne font qu'afficher.",
      "Every game rule lives in core. The Go gateway only talks to Discord, the site and the activity only display.",
    ),
    diagram: {
      columns: [
        {
          title: say("Joueurs", "Players"),
          nodes: [
            { id: "discord", label: "Discord", note: say("commandes et boutons", "commands and buttons") },
            { id: "browser", label: "ender.gg", note: say("navigateur", "browser") },
            { id: "embedded", label: say("Activité Discord", "Discord Activity"), note: say("l'île, dans Discord", "the island, in Discord") },
          ],
        },
        {
          title: say("Bords", "Edges"),
          nodes: [
            { id: "go", label: "discord-go", note: say("Go, disgo, tous les shards", "Go, disgo, every shard"), accent: true },
            { id: "web", label: "web", note: say("SvelteKit, tableau de bord", "SvelteKit dashboard") },
            { id: "activity", label: "activity", note: say("SvelteKit et Phaser", "SvelteKit and Phaser") },
          ],
        },
        {
          title: say("Cœur", "Core"),
          nodes: [
            { id: "mq", label: "RabbitMQ", note: say("contrat protobuf", "protobuf contract") },
            { id: "core", label: "core", note: say("TypeScript sur Bun, modules hexagonaux", "TypeScript on Bun, hexagonal modules"), accent: true },
          ],
        },
        {
          title: say("Données", "Data"),
          nodes: [
            { id: "pg", label: "PostgreSQL", note: "Prisma" },
            { id: "redis", label: "Redis", note: say("cache et verrous", "cache and locks") },
            { id: "minio", label: "MinIO", note: "images, S3" },
            { id: "prom", label: "Prometheus", note: say("métriques, Grafana", "metrics, Grafana"), group: say("Observabilité", "Observability") },
            { id: "loki", label: "Loki", note: say("logs, via Alloy", "logs, through Alloy") },
          ],
        },
      ],
      edges: [
        { from: "discord", to: "go", label: "gateway", mutual: true },
        { from: "browser", to: "web", label: "HTTPS" },
        { from: "embedded", to: "activity", label: "iframe" },
        { from: "go", to: "mq", label: "protobuf", mutual: true },
        { from: "mq", to: "core", mutual: true },
        { from: ["web", "activity"], to: "core", label: "tRPC" },
        { from: "core", to: ["pg", "redis", "minio"] },
        { from: "core", to: ["prom", "loki"] },
      ],
    },
    journey: {
      title: say("Une commande, pas à pas", "One command, step by step"),
      steps: [
        say("Le joueur tape sa commande, Discord l'envoie à la passerelle Go.", "The player types a command and Discord sends it to the Go gateway."),
        say("discord-go l'encode en protobuf et la dépose dans RabbitMQ.", "discord-go encodes it as protobuf and puts it in RabbitMQ."),
        say("core la lit, applique les règles du module concerné et écrit dans PostgreSQL.", "core reads it, applies the rules of the module involved and writes to PostgreSQL."),
        say("La réponse repart par la même file, la passerelle la poste dans le salon.", "The answer goes back through the same queue and the gateway posts it in the channel."),
        say("Les mêmes données sont visibles aussitôt sur ender.gg, par tRPC.", "The same data shows at once on ender.gg, over tRPC."),
      ],
    },
  })),

  "ii-themes": bilingual((say) => ({
    caption: say(
      "Rien n'est installé avant d'avoir été compilé dans une copie du shell : un thème qui casse est retiré, le bureau continue de tourner.",
      "Nothing is installed before it compiled in a copy of the shell: a theme that breaks is left out and the desktop keeps running.",
    ),
    diagram: {
      columns: [
        {
          title: "Sources",
          nodes: [
            { id: "kit", label: "kit", note: say("contrat, dessin, contrôles", "contract, drawing, controls") },
            { id: "themes", label: say("29 thèmes", "29 themes"), note: say("QML et shaders GLSL", "QML and GLSL shaders"), accent: true },
            { id: "extensions", label: "extensions", note: "cryptobar, Rust" },
            { id: "yours", label: say("Tes thèmes", "Your themes"), note: say("créés d'un modèle", "made from a template") },
          ],
        },
        {
          title: "Installation",
          nodes: [
            { id: "systemd", label: "systemd", note: say("guette les mises à jour", "watches for updates") },
            { id: "copy", label: say("Copie du shell", "Copy of the shell"), note: say("originaux restaurés", "originals restored") },
            { id: "manifests", label: say("Manifestes", "Manifests"), note: say("paquets invalides refusés", "invalid packages refused") },
            { id: "compile", label: "Compilation", note: say("ce qui échoue est retiré", "what fails is left out") },
            { id: "publish", label: "Publication", note: say("échange en une fois", "one single swap"), accent: true },
          ],
        },
        {
          title: say("Bureau", "Desktop"),
          nodes: [
            { id: "shell", label: "Quickshell", note: "illogical-impulse, Hyprland", accent: true },
            { id: "outside", label: say("Hors du shell", "Outside the shell"), note: say("réversible, originaux gardés", "reversible, originals kept") },
          ],
        },
        {
          title: say("Ce qui change", "What changes"),
          nodes: [
            { id: "bar", label: say("Barre et dock", "Bar and dock") },
            { id: "panels", label: say("Panneaux", "Panels"), note: "notifications, sessions" },
            { id: "lock", label: say("Fond et verrouillage", "Wallpaper and lock"), note: say("scènes animées", "animated scenes") },
            { id: "terminal", label: "Terminal", note: "kitty, starship", group: "Applications" },
            { id: "gtk", label: "GTK, fuzzel", note: say("couleurs du thème", "theme colours") },
            { id: "borders", label: "Hyprland", note: say("bordures", "borders") },
          ],
        },
      ],
      edges: [
        { from: ["kit", "themes", "extensions", "yours"], to: "copy", label: say("ajoutés", "added") },
        { from: "systemd", to: "copy" },
        { from: "copy", to: "manifests" },
        { from: "manifests", to: "compile" },
        { from: "compile", to: "publish" },
        { from: "publish", to: "shell", label: say("recharge", "reload") },
        { from: "shell", to: "outside" },
        { from: "shell", to: ["bar", "panels", "lock"] },
        { from: "outside", to: ["terminal", "gtk", "borders"] },
      ],
    },
    journey: {
      title: say("Une mise à jour du shell, pas à pas", "A shell update, step by step"),
      steps: [
        say("illogical-impulse se met à jour et remplace ses fichiers, systemd le voit.", "illogical-impulse updates and replaces its files, systemd notices."),
        say("Le shell est copié à côté, puis le kit, les thèmes et les extensions y sont ajoutés.", "The shell is copied aside, then the kit, themes and extensions are added to it."),
        say("La copie est compilée : un thème personnel qui échoue est retiré.", "The copy is compiled: a personal theme that fails is removed."),
        say("Les fichiers validés remplacent les anciens d'un seul coup.", "The files that passed replace the old ones all at once."),
        say("Le shell se recharge, et son journal dit si tout est passé.", "The shell reloads, and its log says whether it worked."),
      ],
    },
  })),

  karamon: bilingual((say) => ({
    caption: say(
      "La CI publie le pack client, le launcher l'installe et connecte le joueur ; le serveur de jeu et ses outils tournent en Docker Compose.",
      "CI publishes the client pack, the launcher installs it and connects the player; the game server and its tools run on Docker Compose.",
    ),
    diagram: {
      columns: [
        {
          title: say("Joueur", "Player"),
          nodes: [
            { id: "launcher", label: "launcher", note: say("Electron, Microsoft ou hors ligne", "Electron, Microsoft or offline"), accent: true },
            { id: "site", label: "karamon.fr", note: say("Svelte, wiki, boutique", "Svelte, wiki, shop") },
          ],
        },
        {
          title: "Distribution",
          nodes: [
            { id: "ci", label: "CI", note: say("build du pack client", "client pack build") },
            { id: "pack", label: "pack.json", note: say("mods et assets", "mods and assets") },
            { id: "api", label: "karamonAPI", note: "Rust, Stripe, releases" },
          ],
        },
        {
          title: say("Serveur de jeu", "Game server"),
          nodes: [
            { id: "mc", label: "Fabric 1.21.1", note: say("Cobblemon, 7 mods maison", "Cobblemon, 7 in-house mods"), accent: true },
            { id: "pg", label: "PostgreSQL", note: say("joueurs, économie, saisons", "players, economy, seasons") },
          ],
        },
        {
          title: say("Outils", "Tools"),
          nodes: [
            { id: "panel", label: "panel", note: "Rust axum, Svelte" },
            { id: "obs", label: "observability", note: "Rust" },
          ],
        },
      ],
      edges: [
        { from: "ci", to: "pack", label: "rrsync" },
        { from: "launcher", to: "pack", label: say("installe", "installs") },
        { from: "site", to: "api" },
        { from: "launcher", to: "mc", label: "play.karamon.fr" },
        { from: "mc", to: "pg" },
        { from: "panel", to: "mc", label: say("API Docker", "Docker API") },
        { from: ["panel", "obs"], to: "pg" },
      ],
    },
    journey: {
      title: say("Rejoindre le serveur, pas à pas", "Joining the server, step by step"),
      steps: [
        say("La CI construit le pack client et le publie avec son manifeste.", "CI builds the client pack and publishes it with its manifest."),
        say("Le launcher lit pack.json et installe les mods et les assets.", "The launcher reads pack.json and installs the mods and assets."),
        say("Le joueur se connecte avec son compte Microsoft ou hors ligne, puis rejoint le serveur.", "The player signs in with Microsoft or offline, then joins the server."),
        say("Les mods lisent et écrivent sa progression dans PostgreSQL.", "The mods read and write their progress in PostgreSQL."),
        say("Le panel pilote le conteneur Minecraft par l'API Docker.", "The panel drives the Minecraft container through the Docker API."),
      ],
    },
  })),

  ganyu: bilingual((say) => ({
    caption: say(
      "Toute décision et toute donnée passent par core. Un serveur PRO a son propre bot, dans son propre conteneur, avec la même image que le bot principal.",
      "Every decision and every piece of data goes through core. A PRO server gets its own bot, in its own container, from the same image as the main bot.",
    ),
    diagram: {
      columns: [
        {
          title: say("Utilisateurs", "Users"),
          nodes: [
            { id: "members", label: "Discord", note: say("membres des serveurs", "server members") },
            { id: "admins", label: "ganyu.fr", note: say("équipes des serveurs", "server staff") },
          ],
        },
        {
          title: say("Bords", "Edges"),
          nodes: [
            { id: "go", label: "discord-go", note: say("Go, disgo, le bot", "Go, disgo, the bot"), accent: true },
            { id: "custom", label: say("Bots personnalisés", "Custom bots"), note: say("un conteneur par serveur PRO", "one container per PRO server") },
            { id: "arcade", label: "arcade", note: say("activité Discord, poker", "Discord Activity, poker") },
            { id: "dashboard", label: say("Tableau de bord", "Dashboard"), note: "SvelteKit, Tailwind" },
          ],
        },
        {
          title: say("Cœur", "Core"),
          nodes: [
            { id: "orchestrator", label: say("Orchestrateur", "Orchestrator"), note: say("Rust, lance les bots PRO dans Docker", "Rust, runs the PRO bots in Docker") },
            { id: "mq", label: "RabbitMQ", note: say("protobuf, une file par bot", "protobuf, one queue per bot") },
            { id: "core", label: "core", note: "TypeScript, tRPC", accent: true },
          ],
        },
        {
          title: say("Données", "Data"),
          nodes: [
            { id: "pg", label: "PostgreSQL", note: say("source de vérité", "source of truth") },
            { id: "redis", label: "Redis", note: say("cache et état des shards", "cache and shard state") },
          ],
        },
      ],
      edges: [
        { from: "members", to: ["go", "custom"], label: "gateway", mutual: true },
        { from: "members", to: "arcade" },
        { from: "admins", to: "dashboard", label: "HTTPS" },
        { from: "orchestrator", to: "custom" },
        { from: ["go", "custom"], to: "mq", label: "protobuf", mutual: true },
        { from: "mq", to: "core", mutual: true },
        { from: ["arcade", "dashboard"], to: "core", label: "tRPC" },
        { from: "orchestrator", to: "pg" },
        { from: "core", to: ["pg", "redis"] },
      ],
    },
    journey: {
      title: say("Un message Discord, pas à pas", "One Discord message, step by step"),
      steps: [
        say("Le bot reçoit le message et publie un événement protobuf dans RabbitMQ.", "The bot receives the message and publishes a protobuf event to RabbitMQ."),
        say("core l'écarte s'il l'a déjà traité : une relivraison ne compte jamais deux fois.", "core drops it if it was already handled: a redelivery never counts twice."),
        say("L'expérience, le niveau et le rôle à donner sont calculés et enregistrés.", "Experience, level and the role to grant are computed and saved."),
        say("core renvoie l'ordre dans la file du bot concerné, principal ou personnalisé.", "core sends the order to the queue of the right bot, main or custom."),
        say("Le bot agit sur Discord et confirme l'envoi.", "The bot acts on Discord and confirms the delivery."),
      ],
    },
  })),

  takt: bilingual((say) => ({
    caption: say(
      "Un monolithe modulaire : une file durable sépare l'ingestion de l'écriture, et la lecture ne touche jamais le chemin chaud.",
      "A modular monolith: a durable queue separates ingestion from writes, and reads never touch the hot path.",
    ),
    diagram: {
      columns: [
        {
          title: say("Collecte", "Collection"),
          nodes: [
            { id: "js", label: "takt.js", note: say("2,5 ko gzip, sans cookie", "2.5 KB gzip, no cookies") },
            { id: "s2s", label: say("SDK serveur", "Server SDKs"), note: say("PHP, Node, événements d'achat", "PHP, Node, purchase events") },
          ],
        },
        {
          title: "Ingestion",
          nodes: [
            { id: "ingest", label: "ingest", note: "Go, HTTP", accent: true },
            { id: "nats", label: "NATS JetStream", note: say("file durable", "durable queue") },
            { id: "worker", label: "worker", note: "sharding HRW, KEDA" },
          ],
        },
        {
          title: say("Stockage", "Storage"),
          nodes: [
            { id: "redis", label: "Redis", note: say("cache et quotas", "cache and quotas") },
            { id: "pg", label: "Postgres + Ent", note: say("comptes, sites, RBAC", "accounts, sites, RBAC") },
            { id: "ch", label: "ClickHouse", note: say("événements analytiques", "analytics events") },
          ],
        },
        {
          title: say("Lecture", "Reads"),
          nodes: [
            { id: "api", label: "api", note: "REST, OpenAPI, MCP", accent: true },
            { id: "dash", label: "dashboard", note: say("SvelteKit, embarqué dans api", "SvelteKit, embedded in api") },
          ],
        },
      ],
      edges: [
        { from: ["js", "s2s"], to: "ingest", label: "POST" },
        { from: "ingest", to: "nats", label: "publish" },
        { from: "nats", to: "worker", label: "pull" },
        { from: "worker", to: "ch", label: "batch INSERT" },
        { from: ["ch", "pg", "redis"], to: "api" },
        { from: "api", to: "dash" },
      ],
    },
    journey: {
      title: say("Une page vue, pas à pas", "One page view, step by step"),
      steps: [
        say("Le script envoie l'événement, sans cookie ni identifiant personnel.", "The script sends the event, with no cookie and no personal identifier."),
        say("ingest l'enrichit côté serveur et le publie dans NATS JetStream.", "ingest enriches it on the server and publishes it to NATS JetStream."),
        say("Un worker le récupère et l'écrit par lots dans ClickHouse.", "A worker pulls it and writes it to ClickHouse in batches."),
        say("L'API lit ClickHouse, avec les droits du compte tenus dans Postgres.", "The API reads ClickHouse, with the account's rights held in Postgres."),
        say("Le tableau de bord ou un agent branché en MCP affiche le chiffre.", "The dashboard, or an agent connected over MCP, shows the figure."),
      ],
    },
  })),

  herrscher: bilingual((say) => ({
    caption: say(
      "Hexagonal : contracts est l'autorité, le cœur ne dépend d'aucun bord et les bords ne dépendent d'aucun cœur. Chaque case des bords est un greffon compilé dans le binaire, sauf l'app de bureau, qui est un client à part.",
      "Hexagonal: contracts is the authority, the core depends on no edge and the edges depend on no core. Each box on the edges is a plugin compiled into the binary, except the desktop app, which is a separate client.",
    ),
    diagram: {
      columns: [
        {
          title: say("Canaux", "Channels"),
          nodes: [
            { id: "discord", label: "Discord", note: say("salons, menus, fichiers", "channels, menus, files") },
            { id: "telegram", label: "Telegram", note: say("privé, groupes, sujets", "private, groups, topics") },
            { id: "tui", label: "Terminal", note: say("Bubble Tea, onglets", "Bubble Tea, tabs") },
            { id: "desktop", label: say("App de bureau", "Desktop app"), note: "Tauri 2, Svelte 5" },
            { id: "vault", label: say("Vault Obsidian", "Obsidian vault"), note: say("partagé par projet, privé par agent", "shared per project, private per agent"), group: say("Mémoire", "Memory") },
            { id: "extractor", label: "LLM extractor", note: say("distille le travail fini", "distils finished work") },
          ],
        },
        {
          title: say("Daemon Go", "Go daemon"),
          nodes: [
            { id: "coordinator", label: "coordinator", note: say("délègue, répartit, fusionne", "delegate, fan out, merge") },
            { id: "sessions", label: "sessions", note: say("supervisées, locales ou par SSH", "supervised, local or over SSH"), accent: true },
            { id: "budgets", label: "budgets", note: say("dollars et tokens, par session et par groupe", "dollars and tokens, per session and cohort") },
            { id: "orchestrator", label: "orchestrator", note: say("rappelle et consolide la mémoire", "recalls and consolidates memory") },
            { id: "approvals", label: say("approbations", "approvals"), note: say("allow, ask, deny avant chaque outil", "allow, ask, deny before each tool") },
            { id: "contracts", label: "contracts", note: say("ports et types neutres", "ports and neutral types"), group: say("Tout dépend de", "Everything depends on"), accent: true },
          ],
        },
        {
          title: say("Modèles", "Models"),
          nodes: [
            { id: "claude", label: "Claude", note: "stream json" },
            { id: "codex", label: "Codex" },
            { id: "cursor", label: "Cursor" },
            { id: "grok", label: "Grok" },
            { id: "antigravity", label: "Antigravity" },
            { id: "pixellab", label: "PixelLab", note: say("pixel art, pas du texte", "pixel art, not text") },
          ],
        },
        {
          title: say("Ce que l'agent touche", "What the agent touches"),
          nodes: [
            { id: "worktree", label: say("Worktree git", "Git worktree"), note: say("un par session, isolé", "one per session, isolated"), accent: true },
            { id: "skills", label: "skills", note: say("un SKILL.md, tous les modèles", "one SKILL.md, every model") },
            { id: "mcp", label: say("Serveurs MCP", "MCP servers"), note: say("un seul registre", "a single registry") },
            { id: "forge", label: "GitHub", note: say("PR, revues, CI, issues", "PRs, reviews, CI, issues") },
            { id: "connectors", label: say("Connecteurs", "Connectors"), note: say("mail, agenda, fichiers", "mail, calendar, files") },
          ],
        },
      ],
      edges: [
        { from: ["discord", "telegram", "tui", "desktop"], to: "sessions", label: "messages", mutual: true },
        { from: "coordinator", to: "sessions", mutual: true },
        { from: "sessions", to: "budgets" },
        { from: "budgets", to: "orchestrator" },
        { from: "orchestrator", to: "approvals" },
        { from: "orchestrator", to: "vault", label: say("port Memory", "Memory port"), mutual: true },
        { from: "orchestrator", to: "extractor" },
        { from: "sessions", to: ["claude", "codex", "cursor", "grok", "antigravity", "pixellab"], label: say("port Backend", "Backend port") },
        { from: ["claude", "codex", "cursor", "grok", "antigravity"], to: ["worktree", "skills", "mcp", "forge", "connectors"], label: say("outils", "tools") },
      ],
    },
    journey: {
      title: say("Un tour, pas à pas", "One turn, step by step"),
      steps: [
        say("Un message arrive par un canal et retrouve sa session, son agent et son worktree.", "A message comes in from a channel and finds its session, its agent and its worktree."),
        say("Le budget est vérifié. Plafond atteint : la session se met en pause.", "The budget is checked. If the cap is reached, the session pauses."),
        say("L'orchestrator rappelle la mémoire du projet et de l'agent, et le menu des skills est joint au tour.", "The orchestrator recalls project and agent memory, and the skills menu joins the turn."),
        say("Le modèle répond en direct. Chaque appel d'outil passe d'abord par les règles d'approbation.", "The model answers live. Every tool call goes through the approval rules first."),
        say("Si la tâche s'y prête, l'agent en délègue une part à une autre session, sur un autre modèle.", "When the task allows it, the agent delegates a part to another session, on another model."),
        say("La réponse repart dans le canal d'origine, avec les fichiers produits.", "The answer goes back to its channel, with the files produced."),
        say("Le tour est tracé en OpenTelemetry si un collecteur est réglé : durées, tokens et outils, jamais les textes.", "The turn is traced over OpenTelemetry when a collector is set: timings, tokens and tools, never the texts."),
        say("Le jeton de reprise est gardé : après un redémarrage, la conversation continue.", "The resume token is kept: after a restart, the conversation goes on."),
      ],
    },
  })),

  naht: bilingual((say) => ({
    caption: say(
      "Studio ne peut ni lire le disque ni recevoir de push : le plugin vient donc chercher les changements chez le daemon. Il ne décide de rien, toute la logique est dans naht-core, qui ne touche pas au réseau.",
      "Studio can neither read the disk nor receive a push, so the plugin comes to the daemon for changes. It decides nothing: all the logic sits in naht-core, which never touches the network.",
    ),
    diagram: {
      columns: [
        {
          title: say("Disque", "Disk"),
          nodes: [
            { id: "scripts", label: say("Scripts .luau", ".luau scripts"), note: say("ton éditeur, ton git", "your editor, your git") },
            { id: "terrain", label: "Terrain.terrain", note: say("voxels, canal séparé", "voxels, own channel") },
            { id: "config", label: "naht.toml", note: say("facultatif, exceptions", "optional, exceptions") },
          ],
        },
        {
          title: say("Daemon naht", "naht daemon"),
          nodes: [
            { id: "watcher", label: "watcher", note: say("regroupe les événements", "groups the events") },
            { id: "session", label: "session", note: say("ordonne, écrit, annule si échec", "orders, writes, rolls back"), accent: true },
            { id: "cli", label: "CLI", note: "init, serve, status, resolve, pull, build" },
          ],
        },
        {
          title: "naht-core",
          nodes: [
            { id: "mapper", label: "PathMapper", note: say("chemin vers instance", "path to instance") },
            { id: "middleware", label: "middleware", note: say("fichier vers snapshot, rbx-dom", "file to snapshot, rbx-dom") },
            { id: "reconciler", label: "reconciler", note: say("compare à la base", "diffs against the base"), accent: true },
            { id: "merge", label: say("Fusion 3-way", "3-way merge"), note: say("ou marqueurs de conflit", "or conflict markers") },
            { id: "state", label: "SQLite", note: say("base de la dernière synchro", "last-sync base") },
          ],
        },
        {
          title: say("Vers Studio", "Towards Studio"),
          nodes: [
            { id: "server", label: say("Serveur localhost", "localhost server"), note: say("axum, jeton par projet", "axum, token per project"), accent: true },
            { id: "plugin", label: say("Plugin Luau", "Luau plugin"), note: say("long-poll, applique, acquitte", "long-polls, applies, acks") },
            { id: "datamodel", label: "DataModel", note: say("ta place ouverte dans Studio", "your place, open in Studio") },
          ],
        },
      ],
      edges: [
        { from: ["scripts", "terrain"], to: "watcher", label: "notify" },
        { from: "config", to: "session" },
        { from: "watcher", to: "session" },
        { from: "cli", to: "session" },
        { from: "session", to: "mapper", label: say("changements", "changes") },
        { from: "mapper", to: "middleware" },
        { from: "middleware", to: "reconciler" },
        { from: "reconciler", to: "merge", mutual: true },
        { from: "merge", to: "state", mutual: true },
        { from: "reconciler", to: "server", label: say("patchs", "patches"), mutual: true },
        { from: "server", to: "plugin", label: "MessagePack", mutual: true },
        { from: "plugin", to: "datamodel", mutual: true },
      ],
    },
    journey: {
      title: say("Un script modifié des deux côtés, pas à pas", "A script edited on both sides, step by step"),
      steps: [
        say("Le watcher voit le fichier changer, le plugin envoie la version de Studio.", "The watcher sees the file change, the plugin sends the Studio version."),
        say("Le reconciler compare les deux à la dernière version synchronisée, gardée en SQLite.", "The reconciler compares both with the last synced version, kept in SQLite."),
        say("Si les changements sont compatibles, ils sont fusionnés et écrits des deux côtés.", "When the changes are compatible, they are merged and written on both sides."),
        say("Sinon, des marqueurs façon git sont posés dans le fichier et ce chemin est gelé.", "Otherwise git-style markers go into the file and that path is frozen."),
        say("naht resolve relance le chemin une fois le conflit réglé ; le reste n'a jamais cessé de se synchroniser.", "naht resolve restarts the path once the conflict is settled; everything else never stopped syncing."),
        say("La base n'avance que lorsque le plugin a confirmé : une coupure ne fait rien perdre.", "The base only advances once the plugin confirms: a dropped connection loses nothing."),
      ],
    },
  })),

  gewebe: bilingual((say) => ({
    caption: say(
      "Le cœur ne connaît ni Bun, ni Minecraft : les scripts entrent d'un côté, une surface de dessin se branche de l'autre.",
      "The core knows neither Bun nor Minecraft: scripts come in on one side, a drawing surface plugs in on the other.",
    ),
    diagram: {
      columns: [
        {
          title: say("La page", "The page"),
          nodes: [
            { id: "markup", label: "HTML", note: say("structure", "structure") },
            { id: "sheet", label: "CSS", note: say("cascade, animations", "cascade, animations") },
            { id: "code", label: "JS, TS, JSX", note: say("comportement", "behaviour") },
          ],
        },
        {
          title: say("Moteur", "Engine"),
          nodes: [
            { id: "core", label: "core", note: say("arbre, styles, mise en page, sans dépendance", "tree, styles, layout, no dependency"), accent: true },
            { id: "script", label: "script", note: say("le DOM, côté Java", "the DOM, Java side") },
            { id: "bun", label: "Bun", note: say("exécute les scripts", "runs the scripts") },
          ],
        },
        {
          title: say("Surfaces", "Surfaces"),
          nodes: [
            { id: "raster", label: "raster", note: say("une image, avec Java2D", "an image, with Java2D") },
            { id: "fabric", label: "fabric", note: say("écrans et HUD de Minecraft", "Minecraft screens and HUD") },
            { id: "canvas", label: say("La tienne", "Yours"), note: say("onze méthodes à écrire", "eleven methods to write") },
          ],
        },
      ],
      edges: [
        { from: ["markup", "sheet"], to: "core" },
        { from: "code", to: "bun" },
        { from: "bun", to: "script", label: "JSON", mutual: true },
        { from: "script", to: "core", mutual: true },
        { from: "core", to: ["raster", "fabric", "canvas"] },
      ],
    },
    journey: {
      title: say("Un clic, pas à pas", "A click, step by step"),
      steps: [
        say("La vue cherche l'élément sous le pointeur, transformations comprises.", "The view finds the element under the pointer, transforms included."),
        say("L'événement part vers Bun, qui appelle les écouteurs de la page.", "The event goes to Bun, which calls the listeners of the page."),
        say("Le script modifie le DOM : chaque demande revient à Java, qui répond aussitôt.", "The script changes the DOM: each request comes back to Java, which answers at once."),
        say("La page n'est remise en page que si quelque chose a changé.", "The page is laid out again only if something changed."),
        say("La surface reçoit des formes, des mots et des images à dessiner.", "The surface receives shapes, words and pictures to draw."),
      ],
    },
  })),

  imagebank: bilingual((say) => ({
    caption: say(
      "Trois portes, un seul service : la ligne de commande, l'API et le serveur MCP appellent la même bibliothèque, donc les mêmes règles.",
      "Three doors, one service: the command line, the API and the MCP server call the same library, so the same rules.",
    ),
    diagram: {
      columns: [
        {
          title: say("Qui appelle", "Callers"),
          nodes: [
            { id: "owner", label: say("Toi", "You"), note: say("parcours, tags, notes", "browse, tag, rate") },
            { id: "agent", label: say("Agent de code", "Coding agent"), note: say("Claude, Codex, client MCP", "Claude, Codex, MCP client") },
            { id: "herrscher", label: "Herrscher", note: say("capture les images générées", "captures generated images") },
          ],
        },
        {
          title: say("Portes", "Doors"),
          nodes: [
            { id: "cli", label: "CLI", note: say("clap, texte ou JSON", "clap, text or JSON") },
            { id: "mcp", label: say("Serveur MCP", "MCP server"), note: "JSON-RPC, stdio" },
            { id: "http", label: say("Serveur HTTP", "HTTP server"), note: say("axum, socket Unix privé", "axum, private Unix socket") },
          ],
        },
        {
          title: "imagebank-core",
          nodes: [
            { id: "validation", label: "validation", note: say("refuse ce qui n'est pas une image", "refuses what is not an image") },
            { id: "bank", label: "Service", note: say("ajout, recherche, annotation", "add, search, annotate"), accent: true },
            { id: "journal", label: "journal", note: say("avant, après, auteur", "before, after, author") },
          ],
        },
        {
          title: say("Stockage", "Storage"),
          nodes: [
            { id: "blobs", label: "blobs/", note: say("un fichier par SHA-256", "one file per SHA-256") },
            { id: "sqlite", label: "SQLite", note: say("WAL, projets, prompts, seeds, notes", "WAL, projects, prompts, seeds, ratings") },
          ],
        },
      ],
      edges: [
        { from: "owner", to: "cli" },
        { from: "agent", to: "mcp", label: "MCP" },
        { from: "herrscher", to: "http", label: "HTTP" },
        { from: ["cli", "mcp", "http"], to: "bank" },
        { from: "bank", to: "validation" },
        { from: "bank", to: "journal" },
        { from: "bank", to: ["blobs", "sqlite"] },
      ],
    },
    journey: {
      title: say("Une image ajoutée, pas à pas", "Adding an image, step by step"),
      steps: [
        say("Une des trois portes reçoit l'image, son prompt, son seed et ses paramètres.", "One of the three doors receives the image, its prompt, seed and parameters."),
        say("Le format est lu dans le fichier lui-même, pas dans son nom.", "The format is read from the file itself, not from its name."),
        say("Le SHA-256 donne le chemin : une image déjà là n'est pas réécrite.", "The SHA-256 gives the path: an image already there is not written again."),
        say("Le fichier est écrit à côté puis renommé, personne ne lit une image à moitié écrite.", "The file is written aside then renamed, so nobody reads a half-written image."),
        say("L'entrée, sa génération et sa ligne de journal passent dans une seule transaction.", "The entry, its generation and its journal row go in one transaction."),
      ],
    },
  })),
};
