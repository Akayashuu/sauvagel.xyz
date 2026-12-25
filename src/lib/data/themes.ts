export interface Theme {
  id: string;
  card: string;
  accent: string;
  text: string;
}

export const themes: Theme[] = [
  { id: "ascii", card: "#0a0e14", accent: "#55c2f0", text: "#dbe5ef" },
  { id: "bretagne", card: "#0d1114", accent: "#8fc7c9", text: "#f2f4f4" },
  { id: "campfire", card: "#14100d", accent: "#ff9a3c", text: "#f3e6d8" },
  { id: "chaaaaa", card: "#fff8ee", accent: "#ff6200", text: "#151515" },
  { id: "city", card: "#120d1f", accent: "#c084ff", text: "#f0e6fa" },
  { id: "claude", card: "#1f1e1b", accent: "#d97757", text: "#f0eee6" },
  { id: "deepseek", card: "#070d1f", accent: "#5b7cff", text: "#e2e8ff" },
  { id: "dvd", card: "#17131c", accent: "#4fd1ff", text: "#ececf0" },
  { id: "france", card: "#0a0f22", accent: "#6f8dff", text: "#f3f4fa" },
  { id: "gemini", card: "#0e1118", accent: "#6c9bff", text: "#e3e8f4" },
  { id: "gpt", card: "#212121", accent: "#19c37d", text: "#ececec" },
  { id: "grok", card: "#050505", accent: "#e8e8e8", text: "#f5f5f5" },
  { id: "invaders", card: "#08080c", accent: "#6dff8a", text: "#eaf5ec" },
  { id: "japan", card: "#17111a", accent: "#ff9ebb", text: "#f9ecf1" },
  { id: "llama", card: "#10141f", accent: "#6fa8ff", text: "#e8ecf5" },
  { id: "matrix", card: "#060b07", accent: "#3ddc6a", text: "#d3f5da" },
  { id: "mistral", card: "#170f0a", accent: "#ff8205", text: "#fff0c3" },
  { id: "noel", card: "#0b1512", accent: "#4fc47f", text: "#f3f7f2" },
  { id: "pandemonium", card: "#0a0406", accent: "#ff5a2a", text: "#f6e6cf" },
  { id: "pandemoniumSupabase", card: "#040b08", accent: "#3ecf8e", text: "#e6fff3" },
  { id: "pong", card: "#0a0a0a", accent: "#f0f0f0", text: "#f0f0f0" },
  { id: "promethee", card: "#262626", accent: "#df633a", text: "#f2f2f2" },
  { id: "rainbow", card: "#0b1230", accent: "#ff8ad1", text: "#eef0ff" },
  { id: "singularity", card: "#0b0605", accent: "#ff9a4a", text: "#fff1e0" },
  { id: "snake", card: "#0d1208", accent: "#a4d13f", text: "#e9f2d8" },
  { id: "space", card: "#0b0a18", accent: "#9b8cff", text: "#e6e3f7" },
  { id: "tetris", card: "#0c0c14", accent: "#b36bff", text: "#ebe9f5" },
  { id: "tux", card: "#0a1018", accent: "#5fe0c0", text: "#eaf2f7" },
];
