export const fr = {
  home: {
    project: "Projets",
    work: "Parcours",
    education: "Formation",
    stack: "Stack, par nombre de projets",
    families: {
      languages: "Langages",
      interfaces: "Interfaces",
      servers: "Serveurs",
      data: "Données",
      operations: "Infrastructure et outils",
      platforms: "Plateformes",
    },
    blog: "Blog",
    themesFrom: "Thèmes, tirés de",
    theme: "Thème",
    nextTheme: "T thème suivant",
    site: "Site",
    code: "Code",
    sourcePublic: "code public",
    sourcePrivate: "code privé",
    since: "depuis",
    preview: "Aperçu de",
  },
  experience: {
    items: [
      {
        company: "VSK Studio",
        role: "CEO & Co-fondateur",
        period: "2025 à aujourd'hui",
        description: [
          "CEO et co-fondateur d'un studio de développement web sur-mesure",
          "Sites et applications web modernes pour des clients (React, TypeScript, Docker)",
          "Pilotage des projets de A à Z : conception, développement, déploiement et maintenance",
          "Direction de l'activité, de la stratégie et de la relation client",
        ],
      },
      {
        company: "Green Ideas",
        role: "Full Stack & Mobile / DevOps",
        period: "2024 à 2025",
        description: [
          "Modules PrestaShop custom pour des clients e-commerce",
          "App mobile cross-platform en React Native",
          "Modules Android natifs en Kotlin pour du monitoring d'onduleurs solaires",
          "Interfaces web en Vue.js",
          "Déploiement et containerisation Docker",
          "Maintenance corrective et gestion des évolutions sur des codebases existantes",
        ],
      },
      {
        company: "CH de Calais",
        role: "Développeur Full Stack",
        period: "4 mois",
        description: [
          "App de génération de tests from scratch pour un serveur EAI (front + back)",
          "Maintenance et amélioration d'une app Symfony de gestion de comptes",
          "Mise en production",
        ],
      },
    ],
  },
  projects: {
    items: [
      {
        name: "Enderbot",
        tagline: "Bot RPG Discord, 6000+ cartes",
        description:
          "Un bot RPG Discord avancé combinant exploration, collection de cartes (6000+ cartes de jeux vidéo, anime et manga), économie, craft et guerres multijoueur. Monorepo Bun : une passerelle Discord en Go (disgo) qui porte tous les shards, un cœur TypeScript relié par RabbitMQ et protobuf, Prisma sur PostgreSQL, Redis, et un dashboard SvelteKit + Tailwind. Free-to-play, actif depuis 2017.",
        details: {
          features: [
            "Plus de 6 000 cartes collectibles issues de jeux vidéo, anime et manga",
            "Mécaniques RPG : leveling de héros, craft d'objets, système de construction",
            "Exploration à travers plusieurs lieux et biomes",
            "Système d'organisations : formez une équipe et affrontez d'autres joueurs dans les classements",
            "Économie, carte de guerre et classements compétitifs",
            "Dashboard SvelteKit + Tailwind avec logs, classement, bibliothèque et stats serveur",
            "API publique sur ender.gg, déployée en Docker",
            "Passerelle Discord en Go (disgo) : tous les shards dans un seul process, reliée au cœur TypeScript par RabbitMQ et protobuf",
            "Donjons, quêtes et familiers, avec une île d'organisation en 3D (three.js) sur le dashboard",
            "Monorepo Bun avec Prisma, PostgreSQL et Redis, observabilité Prometheus, Grafana et Loki",
          ],
        },
      },
      {
        name: "ii-themes",
        tagline: "29 thèmes animés pour Hyprland",
        description:
          "Une commande change tout le bureau illogical-impulse : fond d'écran, barre, panneaux, notifications, verrouillage, terminal et applications. Chaque décor est dessiné en direct par le shell, pixel par pixel, sans vidéo ni image. cryptobar, en Rust, y affiche les cours crypto dans la barre, le terminal et une fenêtre GTK4.",
        details: {
          features: [
            "29 thèmes, chacun avec son paysage, son horloge, ses espaces de travail et ses jauges",
            "La mémoire dessine le relief, le processeur donne la vitesse, et des personnages passent d'une machine à l'autre",
            "Décors écrits en QML et en shaders GLSL",
            "kitty, starship, fuzzel et les applications GTK suivent le thème",
            "Le kit est compilé dans une copie du shell avant d'être publié : ce qui ne marche pas avec ta version est laissé de côté",
            "Il se réinstalle après chaque mise à jour d'illogical-impulse, et une commande remet les fichiers d'origine",
            "cryptobar intégré : cours, courbe et alertes dans la barre, portefeuille en lecture seule, sans clé d'API",
            "Extensions et thèmes personnels, créés depuis un modèle",
          ],
        },
      },
      {
        name: "ShortCrew",
        tagline: "Réécriture du site, 3 fois plus rapide",
        description:
          "La réécriture du site shortcrew.fr, faite pour ShortCrew : mêmes pages, nouvelle base en SvelteKit et TypeScript. Sur mobile, l'image principale s'affiche en 1,3 s au lieu de 4,4 s.",
        details: {
          features: [
            "Mêmes pages et mêmes adresses qu'avant",
            "Pages prérendues avec SvelteKit",
            "Site en français et en anglais",
          ],
          benchmark: {
            items: [
              {
                label: "Affichage de l'image principale",
                before: { display: "4,4 s", share: 1.0 },
                after: { display: "1,3 s", share: 0.3 },
              },
              {
                label: "Poids téléchargé",
                before: { display: "3,2 Mo", share: 1.0 },
                after: { display: "0,55 Mo", share: 0.17 },
              },
              {
                label: "Score de performance Lighthouse, sur 100",
                before: { display: "82", share: 0.82 },
                after: { display: "99", share: 0.99 },
              },
            ],
            note: "Page d'accueil, Lighthouse mobile en 4G lente simulée, médianes de 7 passages, 23 décembre 2026.",
          },
        },
      },
      {
        name: "Karamon",
        tagline: "Serveur Minecraft Cobblemon francophone",
        description:
          "Un serveur Minecraft Cobblemon (des Pokémon dans Minecraft) francophone, construit de bout en bout : sept mods Fabric maison en Java par-dessus Cobbleverse, un launcher Electron qui installe tout en un clic, le site karamon.fr avec wiki et boutique, et des services Rust autour du jeu pour l'administration et l'observabilité. Plusieurs mondes : un spawn protégé, un monde ressources remis à zéro chaque nuit et une carte d'aventure permanente de 48 lieux.",
        details: {
          features: [
            "Environ 280 000 lignes de Java réparties en sept mods Fabric et une centaine de modules de gameplay",
            "Menu K : profil, quêtes, battle pass, guildes et territoires, saisons classées, classements et boutique",
            "Raids légendaires, hôtel des ventes, événements saisonniers et skins de Pokémon générés par script",
            "Monde ressources réinitialisé chaque jour, carte d'aventure permanente avec un butin par joueur et par coffre",
            "Panel d'administration en Rust (axum, sqlx) qui pilote le conteneur Minecraft par l'API Docker",
            "Launcher Electron multiplateforme avec mises à jour automatiques et Rich Presence Discord",
            "Site Svelte bilingue prérendu, wiki Markdown et API Rust pour la boutique Stripe",
          ],
          ecosystemNote:
            "Le serveur et ses mods sont privés, le launcher est open-source.",
        },
      },
      {
        name: "Ganyu.fr",
        tagline: "Bot communautaire Discord",
        description:
          "Un bot Discord pour la gestion de communauté, avec une passerelle Discord en Go (disgo) et un cœur TypeScript sur Bun reliés par RabbitMQ, Prisma et PostgreSQL : leveling avec rôles automatiques, économie et tirages pondérés, mini-jeux et poker en Activité Discord, tickets, modération et messages de bienvenue personnalisés. Dashboard SvelteKit, le tout déployé en Docker.",
        details: {
          features: [
            "Système de leveling avec XP via texte et vocal",
            "Attribution automatique de rôles aux paliers de niveau",
            "Économie avec récompenses quotidiennes/horaires et classements serveur",
            "Tirages pondérés pour des rôles et récompenses rares",
            "Mini-jeux dans Discord et Arcade : poker Texas Hold'em en Activité Discord, lobby temps réel en WebSocket",
            "Outils de modération : logs, auto-rôles, messages de bienvenue/départ",
            "Passerelle Go (disgo) pour tous les shards, cœur TypeScript sur Bun, Prisma + PostgreSQL",
            "Bots personnalisés pour les serveurs PRO : un orchestrateur Rust lance un conteneur Docker par serveur avec son propre jeton",
            "Dashboard SvelteKit + Tailwind sur ganyu.fr avec stats temps réel",
          ],
        },
      },
      {
        name: "Takt",
        tagline: "Analytics web privacy-friendly, self-hosted",
        description:
          "Une plateforme d'analytics web privacy-friendly et self-hosted, notre alternative à Plausible. Cœur en Go avec ClickHouse pour les events et Postgres pour le relationnel, pipeline d'ingestion NATS JetStream et dashboard SvelteKit. Sans cookies, sans données personnelles, conforme RGPD sans bannière. Le cœur est privé, mais tout l'écosystème (SDK, intégrations framework) est open-source, et un serveur MCP distant en OAuth 2.1 est intégré à l'API.",
        details: {
          features: [
            "Privacy by design : pas de cookies, pas de PII, RGPD sans bannière de consentement",
            "Script de tracking < 6 Ko, enrichissement 100 % côté serveur",
            "Cœur Go : ingestion HTTP → NATS JetStream → worker → ClickHouse",
            "Visibilité IA : trafic venu des assistants et passages des robots d'IA, vérifiés par IP",
            "Postgres + Ent pour le relationnel, organisations & RBAC, auth sessions + OAuth/OIDC (Argon2id), passkeys et TOTP",
            "Objectifs et entonnoirs de conversion, mode cluster (sharding HRW + autoscaling KEDA)",
            "Observabilité OpenTelemetry → Prometheus / Grafana / Tempo / Loki",
            "Dashboard SvelteKit construit avec Bun et embarqué dans le binaire Go, déploiement Docker Compose ou Helm",
            "Écosystème open-source : SDK JS (@vskstudio/takt-core), PHP et API de lecture, wrappers React/Vue/Svelte/Solid/Angular/Astro, Laravel/Symfony et plugin WordPress",
          ],
        },
      },
      {
        name: "Herrscher",
        tagline: "Des flottes d'agents IA qui survivent au redémarrage",
        description:
          "Un démon Go auto-hébergé qui fait tourner des flottes d'agents de code : chaque session est un salon, un agent et son propre worktree git, supervisée et relancée toute seule, avec une mémoire persistante en vault Obsidian relue avant chaque tour. Les agents se délèguent du travail entre eux d'un fournisseur de modèle à l'autre, et se pilotent depuis Discord, depuis le terminal ou depuis ta propre passerelle.",
        details: {
          features: [
            "Sessions durables : un salon, un agent, un worktree isolé, repris au jeton du backend après un redémarrage",
            "Mémoire persistante en vault Obsidian, partagée par projet et privée par agent, rappelée avant chaque tour",
            "Consolidation optionnelle du travail d'une session en nœuds de mémoire, avec vieillissement, fusion sémantique et archivage réversible",
            "Délégation multi agents entre fournisseurs : un même run mélange Claude, Codex et Cursor",
            "Interface terminal en onglets vivants, images en protocole kitty ou sixel selon ce que le terminal sait faire, dégradation silencieuse",
            "Greffons compilés dans le binaire façon xcaddy : chaque changement de composition est une transaction qui restaure l'arbre quand le build refuse",
            "Compétences valables sur tous les backends, un fichier SKILL.md par playbook",
          ],
          ecosystemNote:
            "Le daemon et tous ses greffons officiels sont publics : passerelles, backends, mémoire, politique de conversation.",
        },
      },
      {
        name: "Naht",
        tagline: "Sync filesystem ↔ Roblox Studio en Rust",
        description:
          "Un outil Rust de synchronisation de fichiers pour Roblox Studio : il garde ton code sur le disque et ta session Studio alignés dans les deux sens à la fois, et quand les deux côtés modifient le même script il fait un vrai merge 3-way au lieu d'écraser ton travail. Une alternative repensée à Rojo et Argon, construite autour de leurs modes de défaillance.",
        details: {
          features: [
            "Synchronisation bidirectionnelle au cœur du design : un écrit qui échoue met une voie en pause, ne tue jamais la session",
            "Vrai merge 3-way avec base persistée ; les conflits non fusionnables sont marqués façon git et gèlent le chemin jusqu'à résolution",
            "État de dernière synchro persisté en SQLite : restarts et reconnexions re-diffent sans tout réécraser",
            "Convention plutôt que configuration ; naht init --from-rojo migre un projet existant",
            "Propriétés non synchronisables (CSG, MeshId…) détectées et signalées, jamais perdues silencieusement",
            "Démon localhost + protocole MessagePack, CLI, plugin Studio en Luau",
            "Site de doc animé en Svelte ; côté Rust couvert par des tests",
          ],
        },
      },
      {
        name: "Gewebe",
        tagline: "Interfaces HTML pour Java, sans navigateur",
        description:
          "Une bibliothèque Java qui met en page du HTML et du CSS, exécute le JavaScript ou le TypeScript de la page et dessine le résultat. Ni Chromium, ni WebView. Elle produit des images, et un mod Fabric en fait des écrans Minecraft.",
        details: {
          features: [
            "Flex, grid, tableaux, position sticky, variables, calc(), :has(), transitions et @keyframes",
            "Champs, listes, cases à cocher, dialogues, sélection et presse-papiers",
            "DOM, événements, modules, promesses et localStorage : Preact tourne sans modification",
            "Scripts exécutés par Bun, dans un processus à part",
            "Un cœur sans aucune dépendance, qui dessine sur n'importe quelle surface",
            "Mod Fabric : écrans et HUD écrits dans un pack de ressources, relus avec F5",
            "Testée sur Linux, Windows et macOS",
          ],
        },
      },
      {
        name: "ImageBank",
        tagline: "Banque locale d'images générées",
        description:
          "Chaque image est stockée une seule fois, par son SHA-256, avec la façon dont elle a été faite (générateur, modèle, prompt, seed) et ce qu'on en pense (statut, note, tags). Trois accès sur la même bibliothèque : une ligne de commande, une API HTTP sur socket Unix et un serveur MCP pour que les agents cherchent, ajoutent et trient.",
        details: {
          features: [
            "Stockage par empreinte : une image importée deux fois n'existe qu'une fois",
            "Générateur, modèle, prompt, seed et paramètres gardés avec chaque image",
            "Statut, note, tags et commentaire, avec un journal de chaque changement",
            "Ligne de commande avec sortie JSON pour les scripts",
            "API HTTP sur un socket Unix réservé à son propriétaire",
            "Serveur MCP pour chercher, regarder, ajouter et trier depuis un agent",
          ],
        },
      },
    ],
  },
  education: {
    items: [
      {
        degree: "Bachelor dev web",
        school: "Efficom, Lille",
        period: "2024 à 2025",
      },
      {
        degree: "Licence Informatique",
        school: "Université du Littoral Côte d'Opale, Calais",
        period: "2023 à 2024",
      },
      {
        degree: "BTS SIO (SLAM)",
        school: "Lycée Jean Bart, Dunkerque",
        period: "2021 à 2023",
      },
    ],
  },
  projectPage: {
    benchmark: "Performances",
    before: "avant",
    after: "après",
    license: "Licence",
    features: "Fonctionnalités",
    techStack: "Stack",
    architecture: "Architecture",
    tags: {},
    since: "Depuis",
    ecosystem: "Écosystème open-source",
  },
  ui: {
    notFound: "Cette page n'existe pas.",
    scrollHint: "Faites glisser le schéma pour le parcourir",
    essentials: "L'essentiel",
  },
  blog: {
    title: "Notes de terrain",
    subtitle:
      "Ce que j'apprends en production : réécritures, profils de performance et décisions qu'il a fallu défaire.",
    back: "Retour au blog",
    minutes: "min de lecture",
    contents: "Sommaire",
    project: "Projet",
  },
  footer: {
    privacy: "Confidentialité",
  },
  privacy: {
    title: "Confidentialité",
    updated: "Dernière mise à jour : 30 juillet 2026",
    intro:
      "Ce site personnel collecte le strict minimum. Aucune publicité, aucun traceur tiers, aucun cookie soumis à consentement.",
    cookiesTitle: "Cookies",
    cookies:
      "Le site ne dépose aucun cookie publicitaire ni traceur tiers. Aucun bandeau de consentement n'est donc nécessaire.",
    analyticsTitle: "Mesure d'audience",
    analytics:
      "La fréquentation est mesurée avec Takt, une solution d'analytics sans cookie et auto-hébergée. Aucun cookie ni identifiant n'est déposé sur votre appareil, et aucun suivi entre différents sites n'est possible.",
    ip:
      "Votre adresse IP sert uniquement, de façon transitoire, à déterminer le pays et à calculer un identifiant de visite anonyme (haché avec une clé renouvelée chaque jour), puis elle est immédiatement supprimée, jamais stockée. Le signal « Do Not Track » de votre navigateur est respecté.",
    rightsTitle: "Contact & droits",
    rights:
      "Pour toute question ou pour exercer vos droits (accès, rectification, effacement), écrivez-moi à",
  },
  profile: {
    title: "Développeur Full Stack",
    description:
      "Léo Sauvage, développeur full stack : TypeScript, Go, Rust, Svelte et systèmes distribués. Projets, parcours et blog.",
  },
};
