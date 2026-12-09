"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // Ignore storage failures in restricted contexts
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light paper mode" : "Switch to dark terminal mode"}
      className="inline-flex items-center gap-1.5 rounded border border-zinc-300 dark:border-zinc-700 px-2.5 py-1 text-[11px] font-mono uppercase tracking-wider text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
    >
      {mounted ? (
        dark ? (
          <>
            <Sun className="h-3.5 w-3.5" />
            <span>Paper</span>
          </>
        ) : (
          <>
            <Moon className="h-3.5 w-3.5" />
            <span>Terminal</span>
          </>
        )
      ) : (
        <span>Theme</span>
      )}
    </button>
  );
}
