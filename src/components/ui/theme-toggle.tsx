"use client";

import { Sun, Moon } from "lucide-react";
import { useTheme } from "@/lib/theme-provider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="btn-icon transition-transform duration-300 hover:rotate-12 hover:scale-110"
      aria-label="Toggle Theme"
    >
      {theme === "light" ? (
        <Moon className="text-black" />
      ) : (
        <Sun className="text-white" />
      )}
    </button>
  );
}
