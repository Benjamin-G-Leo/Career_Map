import u from "./AuroraBackground.module.css";

/**
 * A slow, drifting aurora behind the page. `reached` (0 to 6) is how far along
 * you are; it nudges the glows a little further across the screen at each step.
 */
export function AuroraBackground({ reached }: { reached: number }) {
  return (
    <div className={u.aurora} aria-hidden="true" style={{ ["--p" as string]: reached / 6 }}>
      <div className={`${u.shift} ${u.ribbonShift}`}>
        <div className={u.ribbon} />
      </div>
      <div className={`${u.shift} ${u.a}`}>
        <div className={`${u.blob} ${u.magenta}`} />
      </div>
      <div className={`${u.shift} ${u.b}`}>
        <div className={`${u.blob} ${u.indigo}`} />
      </div>
      <div className={`${u.shift} ${u.c}`}>
        <div className={`${u.blob} ${u.teal}`} />
      </div>
      <div className={`${u.shift} ${u.d}`}>
        <div className={`${u.blob} ${u.violet}`} />
      </div>
    </div>
  );
}
