"use client";

import { useEffect, useState } from "react";
import { Monitor, Moon, Sun } from "lucide-react";

const options = ["system", "light", "dark"] as const;
type Theme = (typeof options)[number];

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("system");
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setDark(media.matches);
    update();
    const saved = document.documentElement.dataset.theme;
    if (saved === "light" || saved === "dark") setTheme(saved);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const isDark = theme === "dark" || (theme === "system" && dark);
    document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach(meta => {
      meta.content = isDark ? "#111111" : "#fafaf7";
    });
  }, [theme, dark]);

  function cycle() {
    const next = options[(options.indexOf(theme) + 1) % options.length];
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem("goat-theme", next); } catch { /* Storage is optional. */ }
  }

  const Icon = theme === "system" ? Monitor : theme === "light" ? Sun : Moon;
  const label = theme === "system" ? `Auto (${dark ? "dark" : "light"})` : theme;
  return (
    <button type="button" onClick={cycle} aria-label={`Theme: ${label}. Switch theme`}
      className="inline-flex whitespace-nowrap items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] px-3 font-mono text-xs uppercase tracking-wider hover:bg-[var(--surface-2)]">
      <Icon size={16} />
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}
