"use client";
import { useEffect, useRef } from "react";
import u from "./MountainArt.module.css";
import type { CSSProperties } from "react";
import { IntroStars } from "./IntroStars";
import { INTRO_MS, LEAVE_MS } from "@/lib/intro";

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
 * Skip it with the button, a click, or Enter, Space or Escape. When it ends (`leaving`), the artwork and
 * stars dissolve over LEAVE_MS while the page behind rises in, then `onGone` removes it.
 */
export function Splash({
  onSkip,
  leaving = false,
  onGone,
}: {
  onSkip?: () => void;
  leaving?: boolean;
  onGone?: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!onSkip || leaving) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") onSkip();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSkip, leaving]);

  useEffect(() => {
    if (!leaving) return;
    const art = ref.current?.querySelector<HTMLElement>("[data-intro-art]");
    const stars = ref.current?.querySelector<HTMLElement>("canvas");
    if (art) {
      // Freeze the artwork at whatever opacity it has right now, then fade from there,
      // so skipping early (when it is still invisible) never makes it flash.
      art.getAnimations().forEach((a) => {
        a.commitStyles();
        a.cancel();
      });
      void art.offsetWidth; // settle the frozen value now, so the fade below always starts from it
      art.style.transition = `opacity ${LEAVE_MS}ms ease`;
      art.style.opacity = "0";
    }
    if (stars) {
      stars.style.transition = `opacity ${Math.round(LEAVE_MS * 0.6)}ms ease`;
      stars.style.opacity = "0";
    }
    const done = window.setTimeout(() => onGone?.(), LEAVE_MS);
    return () => window.clearTimeout(done);
  }, [leaving, onGone]);

  return (
    <div
      ref={ref}
      className={`${u.splashWrap} ${leaving ? u.leaving : ""}`}
      role="status"
      aria-live="polite"
      onClick={leaving ? undefined : onSkip}
    >
      <MountainArt variant="splash" />
      <IntroStars />
      <span className={u.srOnly}>Loading</span>
      {onSkip && !leaving && (
        <button type="button" className={u.skip} onClick={onSkip}>
          Skip intro
        </button>
      )}
    </div>
  );
}
