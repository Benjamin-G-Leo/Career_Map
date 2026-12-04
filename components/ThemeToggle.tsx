"use client";
import { useState } from "react";
import u from "./ui.module.css";

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean | null>(null);
  function toggle() {
    const current =
      dark ??
      (document.documentElement.dataset.theme
        ? document.documentElement.dataset.theme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches);
    const next = !current;
    document.documentElement.dataset.theme = next ? "dark" : "light";
    setDark(next);
  }
  return (
    <button type="button" className={u.textBtn} onClick={toggle} aria-label="Switch between light and dark theme">
      Light / dark
    </button>
  );
}
