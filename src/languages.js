// Palmy Hub — supported languages & starter templates
export const SUPPORTED_LANGUAGES = [
  { name: "TypeScript", ext: ".ts", color: "#3178c6" },
  { name: "JavaScript", ext: ".js", color: "#f1e05a" },
  { name: "Python", ext: ".py", color: "#3572A5" },
  { name: "Rust", ext: ".rs", color: "#dea584" },
  { name: "Go", ext: ".go", color: "#00ADD8" },
  { name: "HTML/CSS", ext: ".html", color: "#e34c26" }
];

export function formatLanguageList() {
  return SUPPORTED_LANGUAGES.map((l) => `${l.name} (${l.ext})`).join(", ");
}
