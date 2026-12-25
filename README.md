# sauvagel.xyz

Portfolio et blog de Léo Sauvage. Site statique prérendu, servi par Nginx sur un VPS.

## Stack

- SvelteKit 3 et Svelte 5 (runes), TypeScript
- CSS sans framework, une seule police auto-hébergée (Geist Mono)
- `adapter-static` : tout le site est prérendu, aucun serveur applicatif en production
- 28 palettes reprises de [ii-themes](https://github.com/Akayashuu/ii-themes) (touche `T`), Takt pour la mesure d'audience sans cookie
- Bun, ESLint, svelte-check

## Structure

```
src/lib/data/      profil, projets, articles, palettes : la source de vérité du contenu
src/lib/i18n/      traductions FR et EN, choisies selon la langue du navigateur
src/lib/components/ composants de page (trou noir, index des projets, schémas, corps d'article)
src/routes/        pages prérendues, plus rss.xml et sitemap.xml générés depuis les données
static/            police, captures, images Open Graph
scripts/           génération des images Open Graph et des icônes (resvg requis)
```

Les articles de blog ne sont pas du markdown : ce sont des tableaux de blocs typés
(`Block[]` dans `src/lib/data/posts.ts`) rendus par `PostBody.svelte`. Les deux langues
partagent donc exactement la même structure, et un bloc de mesures ne peut pas dériver
d'un article à l'autre.

`rss.xml` et `sitemap.xml` sont des routes prérendues : ajouter un article ou un projet
aux données suffit, il n'y a pas de fichier à tenir à jour à la main.

## Développement

```bash
bun install
bun run dev    # serveur de développement
bun run check  # svelte-check (types, a11y)
bun run lint   # eslint
bun run build  # build statique dans build/
```

Les images Open Graph se régénèrent avec `bun scripts/generate-assets.ts <dossier-de-travail>`,
qui a besoin de `resvg` et de `geist-mono.ttf` dans ce dossier.

La stack de l'accueil vient de `src/lib/data/stack.ts`. Après y avoir ajouté un outil,
`bun scripts/generate-tech-icons.ts` régénère les icônes de `static/tech.svg`.

## Intégration continue

`.github/workflows/ci.yml` rejoue ESLint, svelte-check et le build sur chaque push et
chaque pull request vers `master`. La CI ne publie rien.

## Déploiement

La mise en ligne est manuelle, depuis un poste qui a l'accès SSH au serveur :

```bash
bun run build
tar czf - -C build . | ssh <serveur> runuser -u deploy-sauvagel -- /usr/local/bin/sauvagel-publish
```

`sauvagel-publish` refuse une archive sans `index.html`, puis synchronise
`/home/sauvagel.xyz/build`. Il se lance toujours sous le compte `deploy-sauvagel` : des
fichiers écrits en root bloqueraient la publication suivante. Le Nginx d'entrée sert ce
dossier en lecture seule et proxifie `/_takt/` vers la collecte d'audience.

## Live

https://sauvagel.xyz
