import u from "./RouteBackground.module.css";

type Pt = [number, number];

// Seven points per layout: a start just off screen, five waypoints (one per
// step) and a destination pin. Landscape and portrait get their own route so
// nothing is cropped on a phone.
const LAYOUTS = [
  {
    cls: u.wide,
    vb: "0 0 1200 800",
    pts: [[-60, 720], [170, 560], [400, 730], [640, 610], [880, 740], [1040, 540], [1120, 330]] as Pt[],
  },
  {
    cls: u.tall,
    vb: "0 0 600 1000",
    pts: [[-40, 980], [130, 880], [450, 820], [150, 700], [470, 600], [130, 500], [440, 390]] as Pt[],
  },
];

/** One smooth cubic curve per hop (Catmull-Rom converted to Bezier), so each hop can light up on its own. */
function hops(pts: Pt[]): string[] {
  const k = 1 / 5;
  return pts.slice(0, -1).map((b, i) => {
    const a = pts[Math.max(0, i - 1)];
    const c = pts[i + 1];
    const d = pts[Math.min(pts.length - 1, i + 2)];
    const c1 = [b[0] + (c[0] - a[0]) * k, b[1] + (c[1] - a[1]) * k];
    const c2 = [c[0] - (d[0] - b[0]) * k, c[1] - (d[1] - b[1]) * k];
    return `M${b[0]},${b[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${c[0]},${c[1]}`;
  });
}

/**
 * A glowing map route behind the page. `reached` is how far along you are:
 * 0 on the connect screen, 1 to 5 for each step you've reached, 6 on the results.
 */
export function RouteBackground({ reached }: { reached: number }) {
  return (
    <>
      {LAYOUTS.map((layout) => {
        const segs = hops(layout.pts);
        const pin = layout.pts[layout.pts.length - 1];
        return (
          <svg
            key={layout.vb}
            className={`${u.svg} ${layout.cls}`}
            viewBox={layout.vb}
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
            focusable="false"
          >
            {segs.map((d, i) => (
              <path key={`d${i}`} className={u.dots} d={d} />
            ))}
            {segs.map((d, i) => (
              <path key={`l${i}`} className={`${u.lit} ${reached > i ? u.on : ""}`} d={d} pathLength={1} />
            ))}
            {layout.pts.slice(1, -1).map((p, j) => (
              <g key={`s${j}`} transform={`translate(${p[0]} ${p[1]})`} className={`${u.stop} ${reached >= j + 1 ? u.stopOn : ""}`}>
                <circle className={u.halo} r="17" />
                <circle className={u.core} r="8" />
              </g>
            ))}
            <g transform={`translate(${pin[0]} ${pin[1]})`}>
              <g className={`${u.pin} ${reached >= 6 ? u.pinOn : ""}`}>
                <path d="M0,0 C-8,-14 -17,-22 -17,-34 C-17,-44 -9,-52 0,-52 C9,-52 17,-44 17,-34 C17,-22 8,-14 0,0Z" />
                <circle className={u.pinDot} cx="0" cy="-34" r="6" />
              </g>
            </g>
          </svg>
        );
      })}
    </>
  );
}
