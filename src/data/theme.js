export const defaultTheme = {
  primary: "#2F9E7E",
  secondary: "#F26A21",
  dark: "#1A2332",
  light: "#FFFFFF",
  surface: "#F8FAFB",
  border: "#E2E8F0",
};

export function loadTheme() {
  try {
    const saved = localStorage.getItem("bss_theme");
    return saved ? { ...defaultTheme, ...JSON.parse(saved) } : { ...defaultTheme };
  } catch {
    return { ...defaultTheme };
  }
}

export function saveTheme(theme) {
  localStorage.setItem("bss_theme", JSON.stringify(theme));
}
