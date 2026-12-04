"use client";
import { useEffect, useRef } from "react";
import u from "./MountainArt.module.css";
import { INTRO_SCALE as K } from "@/lib/intro";

/**
 * Opening animation: a few thousand stars start scattered across the screen, then
 * sweep in along curved paths and settle into the shape of the artwork. The solid
 * artwork fades up underneath as they arrive (that part is CSS, see `.splash`), and the
 * stars fade out. Every time below is written for a 5 second sequence and multiplied by K
 * (lib/intro.ts), so it always finishes just inside the intro, whatever length it is set to.
 */

const FADE_IN_END = 0.45 * K; // seconds: scattered stars fade in
const FADE_OUT_START = 3.6 * K; // seconds: stars begin to dissolve as the solid art takes over
const FADE_OUT_END = 4.7 * K;

type Star = {
  sx: number; sy: number; // start
  tx: number; ty: number; // target on the artwork
  delay: number; dur: number;
  swirl: number; // how far the path bows sideways
  size: number;
  bright: number; // 0..1, how white-hot it is
  twinkle: number; // phase
  big: boolean; // drawn as a four-point sparkle
};

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

export function IntroStars() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    // Reduced motion: no flying stars; the artwork is simply shown (CSS handles that).
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let cancelled = false;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.scale(dpr, dpr);

    // The artwork's colour comes from the theme, so the stars match it in light and dark mode.
    const art = document.querySelector<HTMLElement>("[data-intro-art]");
    const base = (getComputedStyle(art ?? document.body).backgroundColor.match(/[\d.]+/g) ?? ["255", "63", "208"])
      .slice(0, 3)
      .map(Number);
    const onDark = 0.2126 * base[0] + 0.7152 * base[1] + 0.0722 * base[2] > 110;
    const hot = onDark ? [255, 232, 249] : base; // dark mode: some stars burn almost white

    const img = new Image();
    img.src = "/mountains.png";
    img.onload = () => {
      if (cancelled) return;

      // Sample the artwork's own pixels so the stars form its exact shape.
      const sw = 488;
      const sh = Math.round((sw * img.naturalHeight) / img.naturalWidth);
      const off = document.createElement("canvas");
      off.width = sw;
      off.height = sh;
      const octx = off.getContext("2d", { willReadFrequently: true });
      if (!octx) return;
      octx.drawImage(img, 0, 0, sw, sh);
      const data = octx.getImageData(0, 0, sw, sh).data;
      const pts: [number, number][] = [];
      for (let y = 0; y < sh; y += 2) {
        for (let x = 0; x < sw; x += 2) {
          if (data[(y * sw + x) * 4 + 3] > 150) pts.push([x / sw, y / sh]);
        }
      }
      for (let i = pts.length - 1; i > 0; i--) {
        const j = (Math.random() * (i + 1)) | 0;
        [pts[i], pts[j]] = [pts[j], pts[i]];
      }

      // Map artwork coordinates onto wherever the artwork element sits on screen.
      const r = art?.getBoundingClientRect() ?? new DOMRect(W * 0.15, H * 0.15, W * 0.7, H * 0.7);
      const count = Math.min(pts.length, Math.round(Math.min(3400, Math.max(1300, (W * H) / 420))));
      const stars: Star[] = [];
      for (let i = 0; i < count; i++) {
        const [px, py] = pts[i];
        const tx = r.left + px * r.width;
        const ty = r.top + py * r.height;
        const sx = W / 2 + (Math.random() - 0.5) * W * 1.7;
        const sy = H / 2 + (Math.random() - 0.5) * H * 1.7;
        const big = i < 70;
        stars.push({
          sx, sy, tx, ty,
          delay: (0.25 + Math.random() * 1.45) * K,
          dur: (1.9 + Math.random() * 0.75) * K,
          swirl: (Math.random() - 0.5) * 0.7,
          size: big ? 5 + Math.random() * 5 : 0.9 + Math.random() * 1.6,
          bright: Math.random(),
          twinkle: Math.random() * Math.PI * 2,
          big,
        });
      }

      const t0 = performance.now();
      const draw = () => {
        if (cancelled) return;
        const t = (performance.now() - t0) / 1000;
        ctx.clearRect(0, 0, W, H);
        const intro = clamp01(t / FADE_IN_END);
        const outro = 1 - clamp01((t - FADE_OUT_START) / (FADE_OUT_END - FADE_OUT_START));

        if (outro > 0) {
          for (const s of stars) {
            const p = clamp01((t - s.delay) / s.dur);
            const e = easeInOut(p);
            // Fly in along an arc: straight-line progress plus a sideways bow that peaks mid-flight.
            const dx = s.tx - s.sx;
            const dy = s.ty - s.sy;
            const bow = s.swirl * Math.sin(Math.PI * e);
            const x = s.sx + dx * e - dy * bow;
            const y = s.sy + dy * e + dx * bow;
            const twinkle = 0.65 + 0.35 * Math.sin((t / K) * 5 + s.twinkle);
            const flying = p > 0 && p < 1 ? 1 : 0.85;
            const a = intro * outro * twinkle * flying;
            if (a <= 0.01) continue;

            const mix = s.bright > 0.7 ? 0.8 : s.bright * 0.35;
            const rr = Math.round(base[0] + (hot[0] - base[0]) * mix);
            const gg = Math.round(base[1] + (hot[1] - base[1]) * mix);
            const bb = Math.round(base[2] + (hot[2] - base[2]) * mix);
            ctx.globalAlpha = a;
            ctx.fillStyle = `rgb(${rr},${gg},${bb})`;

            if (s.big) {
              // A four-point sparkle.
              const k = s.size * (0.8 + 0.4 * twinkle);
              ctx.beginPath();
              ctx.moveTo(x, y - k);
              ctx.quadraticCurveTo(x, y, x + k, y);
              ctx.quadraticCurveTo(x, y, x, y + k);
              ctx.quadraticCurveTo(x, y, x - k, y);
              ctx.quadraticCurveTo(x, y, x, y - k);
              ctx.fill();
            } else {
              ctx.fillRect(x - s.size / 2, y - s.size / 2, s.size, s.size);
            }
          }
          ctx.globalAlpha = 1;
        }

        if (t < FADE_OUT_END + 0.05) raf = requestAnimationFrame(draw);
        else ctx.clearRect(0, 0, W, H);
      };
      raf = requestAnimationFrame(draw);
    };

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={ref} className={u.stars} aria-hidden="true" />;
}
