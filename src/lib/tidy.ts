const NBSP = "\u00a0";

export function tidyText(text: string): string {
  return text.replace(/ ([:;?!»%])/g, `${NBSP}$1`).replace(/« /g, `«${NBSP}`);
}

export function tidy<T>(value: T): T {
  if (typeof value === "string") return tidyText(value) as T;
  if (Array.isArray(value)) return value.map(tidy) as T;
  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, tidy(item)])) as T;
  }
  return value;
}
