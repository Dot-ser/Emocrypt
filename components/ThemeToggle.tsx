"use client";

import { Monitor, Moon, Sun } from "lucide-react";

type ThemeMode = "light" | "dark" | "system";

type ThemeToggleProps = {
  themeMode: ThemeMode;
  onToggle: () => void;
};

export function ThemeToggle({ themeMode, onToggle }: ThemeToggleProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="news-toggle inline-flex items-center gap-2 px-4 py-2 text-xs"
    >
      {themeMode === "system" ? (
        <Monitor size={14} />
      ) : themeMode === "dark" ? (
        <Sun size={14} />
      ) : (
        <Moon size={14} />
      )}
      {themeMode === "system"
        ? "System Edition"
        : themeMode === "dark"
          ? "Light Edition"
          : "Night Edition"}
    </button>
  );
}
