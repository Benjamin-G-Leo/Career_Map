"use client";
import { useEffect } from "react";
import u from "./MountainArt.module.css";
import type { CSSProperties } from "react";
import { IntroStars } from "./IntroStars";
import { INTRO_MS } from "@/lib/intro";

const LABEL =
  "Mountains under three stars. To the stars who listen, and the dreams that are answered.";

/**
 * The mountains-and-stars artwork. The image (public/mountains.png) is only an
 * alpha mask; the colour comes from the theme (magenta in dark mode, deep plum
 * in light mode), so it follows the light/dark toggle.
 */
export function MountainArt({ variant = "loader" }: { variant?: "loader" | "splash" }) {
  return (
    <div
      role="img"
      aria-label={LABEL}
      data-intro-art={variant === "splash" ? "" : undefined}
      style={variant === "splash" ? ({ "--intro-ms": `${INTRO_MS}ms` } as CSSProperties) : undefined}
      className={`${u.art} ${variant === "splash" ? u.splash : u.loader}`}
    />
  );
}

/**
 * The first-visit intro: the artwork fills the page for a few seconds when the site first opens in a tab.
 * Skip it with the button, a click, or Enter, Space or Escape.
 */
export function Splash({ onSkip }: { onSkip?: () => void }) {
  useEffect(() => {
    if (!onSkip) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") onSkip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSkip]);

  return (
    <div className={u.splashWrap} role="status" aria-live="polite" onClick={onSkip}>
      <MountainArt variant="splash" />
      <IntroStars />
      <span className={u.srOnly}>Loading</span>
      {onSkip && (
        <button type="button" className={u.skip} onClick={onSkip}>
          Skip intro
        </button>
      )}
    </div>
  );
}
