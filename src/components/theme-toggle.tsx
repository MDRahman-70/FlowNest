"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const { theme, setTheme } = useTheme();

  if (!mounted) return null;

  const nextTheme = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
  const Icon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  return (
    <button
      type="button"
      onClick={() => setTheme(nextTheme)}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg border px-3 text-sm"
      aria-label={`Switch theme. Current theme: ${theme}`}
    >
      <Icon className="h-4 w-4" />
      <span className="capitalize">{theme}</span>
    </button>
  );
}
