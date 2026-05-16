"use client";

import { useEffect, useState } from "react";
import { Moon, SunMedium } from "lucide-react";

const themeKey = "portfolio-theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = window.localStorage.getItem(themeKey) as "dark" | "light" | null;
    const initialTheme = stored || "dark";
    setTheme(initialTheme);
    document.body.classList.toggle("light", initialTheme === "light");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    window.localStorage.setItem(themeKey, nextTheme);
    document.body.classList.toggle("light", nextTheme === "light");
  };

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={toggleTheme}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-600/60 bg-slate-950/90 text-slate-100 transition hover:border-slate-400/50 hover:bg-slate-900/95"
    >
      {theme === "dark" ? <SunMedium size={18} /> : <Moon size={18} />}
    </button>
  );
}
