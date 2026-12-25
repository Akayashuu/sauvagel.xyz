import { projectMeta } from "#lib/data/profile.ts";
import { error, redirect } from "@sveltejs/kit";
import type { PageLoad } from "./$types";

export const prerender = true;

const MOVED: Record<string, string> = { cryptobar: "ii-themes" };

export const load: PageLoad = ({ params }) => {
  const target = MOVED[params.slug];
  if (target) redirect(308, `/projects/${target}`);

  const index = projectMeta.findIndex((p) => p.slug === params.slug);
  if (index === -1) error(404, "Project not found");

  return { index, meta: projectMeta[index] };
};

export function entries() {
  return [...projectMeta.map((p) => p.slug), ...Object.keys(MOVED)].map((slug) => ({ slug }));
}
