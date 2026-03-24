import React, { createContext, useContext, useState, useEffect } from "react";
import { loadTheme, saveTheme } from "../data/theme";
import { loadContent, saveContent } from "../data/contentData";

const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(loadTheme);
  const [content, setContent] = useState(loadContent);
  const [isAdmin, setIsAdmin] = useState(false);
  const [adminPage, setAdminPage] = useState("dashboard");

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--color-primary", theme.primary);
    root.style.setProperty("--color-secondary", theme.secondary);
    root.style.setProperty("--color-dark", theme.dark);
    root.style.setProperty("--color-light", theme.light);
    root.style.setProperty("--color-surface", theme.surface);
    root.style.setProperty("--color-border", theme.border);
  }, [theme]);

  function updateTheme(updates) {
    const next = { ...theme, ...updates };
    setTheme(next);
    saveTheme(next);
  }

  function updateContent(updates) {
    const next = { ...content, ...updates };
    setContent(next);
    saveContent(next);
  }

  function updateContentItem(key, value) {
    const next = { ...content, [key]: value };
    setContent(next);
    saveContent(next);
  }

  return (
    <ThemeContext.Provider
      value={{
        theme,
        updateTheme,
        content,
        updateContent,
        updateContentItem,
        isAdmin,
        setIsAdmin,
        adminPage,
        setAdminPage,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
