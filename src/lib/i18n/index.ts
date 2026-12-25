import { derived, readable } from "svelte/store";
import { tidy } from "#lib/tidy.ts";
import { en } from "./en";
import { fr } from "./fr";

export type Locale = "fr" | "en";

const translations = { fr: tidy(fr), en } as const;

function browserLocale(): Locale {
  if (typeof window === "undefined") return "fr";
  return navigator.language.slice(0, 2) === "fr" ? "fr" : "en";
}

export const locale = readable<Locale>(browserLocale());

export const t = derived(locale, ($locale) => translations[$locale]);
