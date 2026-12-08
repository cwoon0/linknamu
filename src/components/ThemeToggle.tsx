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
      className="absolute right-4 top-4 flex h-8 w-14 items-center rounded-full bg-neutral-300 p-1 transition-colors dark:bg-indigo-500"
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
