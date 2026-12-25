import { get, writable } from "svelte/store";
import { themes, type Theme } from "#lib/data/themes.ts";

const STORAGE_KEY = "theme";
const DEFAULT_ID = "grok";
const DARK_INK = "#050505";
const LIGHT_INK = "#ffffff";
const INK_THRESHOLD = 0.179;
const LIGHT_CARD_SUM = 380;

const byId = (id: string) => themes.find((theme) => theme.id === id);

export const theme = writable<Theme>(byId(DEFAULT_ID) ?? themes[0]);

export function channels(hex: string): number[] {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16));
}

function luminance(hex: string): number {
  const [r, g, b] = channels(hex)
    .map((value) => value / 255)
    .map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

export function inkOver(hex: string): string {
  return luminance(hex) > INK_THRESHOLD ? DARK_INK : LIGHT_INK;
}

function schemeOf(card: string): "light" | "dark" {
  return channels(card).reduce((sum, value) => sum + value, 0) > LIGHT_CARD_SUM ? "light" : "dark";
}

export function wear(next: Theme): void {
  const colours = {
    card: next.card,
    accent: next.accent,
    text: next.text,
    on: inkOver(next.accent),
  };
  const scheme = schemeOf(next.card);
  const { style } = document.documentElement;

  for (const [name, value] of Object.entries(colours)) style.setProperty(`--${name}`, value);
  style.colorScheme = scheme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next.card);
  theme.set(next);

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ id: next.id, scheme, ...colours }));
  } catch {
    return;
  }
}

export function wearNext(): void {
  const current = themes.indexOf(get(theme));
  wear(themes[(current + 1) % themes.length]);
}

export function restoreTheme(): void {
  try {
    const stored = byId(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "{}").id);
    if (stored) wear(stored);
  } catch {
    return;
  }
}
