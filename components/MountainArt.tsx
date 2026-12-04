import u from "./MountainArt.module.css";

const LABEL =
  "Mountains under three stars. To the stars who listen, and the dreams that are answered.";

/**
 * The mountains-and-stars artwork. The image (public/mountains.png) is only an
 * alpha mask; the colour comes from the theme (magenta in dark mode, deep plum
 * in light mode), so it follows the light/dark toggle.
 */
export function MountainArt({ variant = "loader" }: { variant?: "loader" | "splash" }) {
  return <div role="img" aria-label={LABEL} className={`${u.art} ${variant === "splash" ? u.splash : u.loader}`} />;
}

/** Shown while the home page works out whether you're already connected. Fades in late so quick loads never flash it. */
export function Splash() {
  return (
    <div className={u.splashWrap} role="status" aria-live="polite">
      <MountainArt variant="splash" />
      <span className={u.srOnly}>Loading</span>
    </div>
  );
}
