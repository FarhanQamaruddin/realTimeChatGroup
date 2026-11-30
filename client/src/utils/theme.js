export const PALETTES = [
  { id: "emerald", label: "Emerald", from: "#10b981", to: "#0f766e" },
  { id: "ocean", label: "Ocean", from: "#0ea5e9", to: "#1d4ed8" },
  { id: "violet", label: "Violet", from: "#8b5cf6", to: "#7c3aed" },
  { id: "sunset", label: "Sunset", from: "#f97316", to: "#e11d48" },
  { id: "rose", label: "Rose", from: "#f43f5e", to: "#db2777" },
  { id: "amber", label: "Amber", from: "#f59e0b", to: "#d97706" },
  { id: "teal", label: "Teal", from: "#14b8a6", to: "#0e7490" },
  { id: "indigo", label: "Indigo", from: "#6366f1", to: "#4f46e5" },
];

const PALETTE_KEY = "chat-palette";
const THEME_KEY = "chat-theme";

export function getSavedPalette() {
  try {
    return localStorage.getItem(PALETTE_KEY) || "emerald";
  } catch (e) {
    return "emerald";
  }
}

export function applyPalette(id) {
  document.documentElement.dataset.palette = id;
  try {
    localStorage.setItem(PALETTE_KEY, id);
  } catch (e) {}
}

export function isDarkMode() {
  return document.documentElement.classList.contains("dark");
}

export function setDarkMode(on) {
  document.documentElement.classList.toggle("dark", on);
  try {
    localStorage.setItem(THEME_KEY, on ? "dark" : "light");
  } catch (e) {}
}

// Stable color for each user's avatar (same name = same color)
export function avatarColor(name = "") {
  let hash = 0;
  for (const ch of name) {
    hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  }
  return `hsl(${hash % 360} 65% 48%)`;
}

export function getInitials(name = "") {
  const letters = name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("");
  return letters.toUpperCase() || "?";
}
