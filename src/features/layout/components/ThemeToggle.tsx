/**
 * @file ThemeToggle.tsx
 * @description Hydration-safe light/dark theme toggle synced to localStorage and html.dark.
 */

"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { StorageKey, ThemeMode } from "@/constants/site";
import { NAV_COPY } from "@/lib/ui-copy/nav";

/** Accessible icon button toggling light and dark modes. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>(ThemeMode.LIGHT);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains(ThemeMode.DARK);
    setTheme(isDark ? ThemeMode.DARK : ThemeMode.LIGHT);
  }, []);

  const handleToggle = () => {
    const next = theme === ThemeMode.DARK ? ThemeMode.LIGHT : ThemeMode.DARK;
    document.documentElement.classList.toggle(ThemeMode.DARK, next === ThemeMode.DARK);
    window.localStorage.setItem(StorageKey.THEME, next);
    setTheme(next);
  };

  const isDark = theme === ThemeMode.DARK;

  return (
    <button
      type="button"
      className="pf-icon-btn"
      onClick={handleToggle}
      aria-label={isDark ? NAV_COPY.THEME_TOGGLE_LIGHT : NAV_COPY.THEME_TOGGLE_DARK}
    >
      {isDark ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
