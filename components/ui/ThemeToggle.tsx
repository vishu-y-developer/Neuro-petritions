"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-xl border border-[#DCE8E7] bg-white/50 shrink-0" aria-hidden="true" />
    );
  }

  const isDark = theme === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="w-9 h-9 rounded-xl border border-[#DCE8E7] hover:border-[#146C6E]/30 bg-white/80 hover:bg-white dark:bg-[#142526]/80 dark:hover:bg-[#142526] dark:border-[#1e3537] flex items-center justify-center shrink-0 text-[#163334] dark:text-[#e2f0ef] hover:text-[#146C6E] dark:hover:text-[#5ce3e6] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#146C6E] dark:focus-visible:ring-[#5ce3e6] shadow-sm hover:shadow"
      aria-label={`Switch to ${isDark ? "light" : "dark"} theme`}
    >
      {isDark ? (
        <Sun className="w-4 h-4" aria-hidden="true" />
      ) : (
        <Moon className="w-4 h-4" aria-hidden="true" />
      )}
    </button>
  );
}
