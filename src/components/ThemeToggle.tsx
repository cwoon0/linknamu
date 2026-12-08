"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="다크 모드"
      onClick={toggle}
      className="absolute right-0 top-0 flex h-8 w-14 items-center rounded-full border border-white/60 bg-white/40 p-1 shadow-[0_2px_10px_-4px_rgba(30,58,138,0.2)] backdrop-blur-md transition-colors dark:border-white/10 dark:bg-white/10"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm shadow transition-transform duration-200 ${
          dark ? "translate-x-6" : "translate-x-0"
        }`}
      >
        {dark ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
