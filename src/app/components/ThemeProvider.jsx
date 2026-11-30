
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

/* ==========================================
   THEMES
========================================== */

export const THEMES = [
  {
    id: "light",
    label: "Light",
    hint: "Current look",
    mode: "light",
    swatch: ["#f4f6fb", "#fba85a", "#f87295"],
  },
  {
    id: "golden-black",
    label: "Golden Black",
    hint: "Gold on black",
    mode: "dark",
    swatch: ["#050505", "#f6d365", "#d4a017"],
  },
];

/* ==========================================
   FONT SIZES
========================================== */

export const FONT_SIZES = [
  { id: "sm", label: "Small", scale: 0.9 },
  { id: "md", label: "Default", scale: 1 },
  { id: "lg", label: "Large", scale: 1.125 },
  { id: "xl", label: "Extra large", scale: 1.25 },
];

/* ==========================================
   SCROLLBAR STYLES
========================================== */

export const SCROLLBAR_STYLES = [
  {
    id: "default",
    label: "Default",
    color: "#999999",
  },
  {
    id: "orange",
    label: "Orange",
    color: "#fba85a",
  },
  {
    id: "pink",
    label: "Pink",
    color: "#f87295",
  },
  {
    id: "gold",
    label: "Gold",
    color: "#d4a017",
  },
];

/* ==========================================
   CURSOR STYLES
========================================== */

export const CURSOR_STYLES = [
  {
    id: "default",
    label: "Default",
    description: "Normal cursor",
  },
  {
    id: "accent",
    label: "Accent",
    description: "Custom portfolio cursor",
  },
  {
    id: "precision",
    label: "Precision",
    description: "Crosshair cursor",
  },
];

/* ==========================================
   STORAGE
========================================== */

const STORAGE_KEY = "portfolio-appearance";

const DEFAULTS = {
  theme: "light",
  font: "md",
  scrollbar: "orange",
  cursor: "default",
};

/* ==========================================
   CONTEXT
========================================== */

const AppearanceContext = createContext({
  ...DEFAULTS,
  setTheme: () => {},
  setFont: () => {},
  setScrollbar: () => {},
  setCursor: () => {},
  reset: () => {},
});

export const useAppearance = () => useContext(AppearanceContext);

/* ==========================================
   APPLY SETTINGS TO DOCUMENT
========================================== */

function applyToDocument(settings) {
  const root = document.documentElement;

  const theme =
    THEMES.find((item) => item.id === settings.theme) || THEMES[0];

  const font =
    FONT_SIZES.find((item) => item.id === settings.font) || FONT_SIZES[1];

  const scrollbar =
    SCROLLBAR_STYLES.find((item) => item.id === settings.scrollbar) ||
    SCROLLBAR_STYLES[1];

  const cursor =
    CURSOR_STYLES.find((item) => item.id === settings.cursor) ||
    CURSOR_STYLES[0];

  root.setAttribute("data-theme", theme.id);
  root.setAttribute("data-mode", theme.mode);

  root.setAttribute("data-scrollbar", scrollbar.id);
  root.setAttribute("data-cursor", cursor.id);

  root.style.setProperty("--font-scale", String(font.scale));
  root.style.setProperty("--scrollbar-thumb", scrollbar.color);
}

/* ==========================================
   THEME PROVIDER
========================================== */

export function ThemeProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULTS);

  /* Load saved settings */
  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(STORAGE_KEY) || "{}"
      );

      const restored = {
        theme: THEMES.some((item) => item.id === saved.theme)
          ? saved.theme
          : DEFAULTS.theme,

        font: FONT_SIZES.some((item) => item.id === saved.font)
          ? saved.font
          : DEFAULTS.font,

        scrollbar: SCROLLBAR_STYLES.some(
          (item) => item.id === saved.scrollbar
        )
          ? saved.scrollbar
          : DEFAULTS.scrollbar,

        cursor: CURSOR_STYLES.some(
          (item) => item.id === saved.cursor
        )
          ? saved.cursor
          : DEFAULTS.cursor,
      };

      setSettings(restored);
    } catch {
      setSettings(DEFAULTS);
    }
  }, []);

  /* Apply and save settings whenever they change */
  useEffect(() => {
    applyToDocument(settings);

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(settings)
      );
    } catch {
      // Ignore storage errors
    }
  }, [settings]);

  /* ==========================================
     SETTERS
  ========================================== */

  const setTheme = useCallback((theme) => {
    setSettings((current) => ({
      ...current,
      theme,
    }));
  }, []);

  const setFont = useCallback((font) => {
    setSettings((current) => ({
      ...current,
      font,
    }));
  }, []);

  const setScrollbar = useCallback((scrollbar) => {
    setSettings((current) => ({
      ...current,
      scrollbar,
    }));
  }, []);

  const setCursor = useCallback((cursor) => {
    setSettings((current) => ({
      ...current,
      cursor,
    }));
  }, []);

  const reset = useCallback(() => {
    setSettings(DEFAULTS);
  }, []);

  /* ==========================================
     CONTEXT VALUE
  ========================================== */

  const value = useMemo(
    () => ({
      ...settings,
      setTheme,
      setFont,
      setScrollbar,
      setCursor,
      reset,
    }),
    [
      settings,
      setTheme,
      setFont,
      setScrollbar,
      setCursor,
      reset,
    ]
  );

  return (
    <AppearanceContext.Provider value={value}>
      {children}
    </AppearanceContext.Provider>
  );
}
