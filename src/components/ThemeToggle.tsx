"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={dark}
      aria-label="다크 모드"
      onClick={toggle}
      className={`fixed right-4 top-4 flex h-8 w-16 items-center rounded-full border p-1 shadow-sm transition-colors duration-300 ${
        dark ? "border-slate-700 bg-slate-800" : "border-blue-200 bg-blue-200"
      }`}
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full bg-white text-sm shadow transition-transform duration-300 ${
          dark ? "translate-x-8" : "translate-x-0"
        }`}
        aria-hidden
      >
        {dark ? "🌙" : "☀️"}
      </span>
    </button>
  );
}
