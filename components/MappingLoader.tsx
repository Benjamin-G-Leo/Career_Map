import u from "./ui.module.css";
import { MountainArt } from "./MountainArt";

const C = 180; // centre of the 360x360 drawing
const RING = 128;

// Eight career nodes around the dial, one per compass bearing.
const NODES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  return { x: C + Math.cos(a) * 160, y: C + Math.sin(a) * 160 };
});

// 72 tick marks, one every 5 degrees; longer every 45 and 90 degrees.
const TICKS = Array.from({ length: 72 }, (_, i) => {
  const a = (i * 5 * Math.PI) / 180 - Math.PI / 2;
  const len = i % 18 === 0 ? 16 : i % 9 === 0 ? 11 : 6;
  return {
    major: i % 9 === 0,
    x1: C + Math.cos(a) * (RING - len),
    y1: C + Math.sin(a) * (RING - len),
    x2: C + Math.cos(a) * RING,
    y2: C + Math.sin(a) * RING,
  };
});

const LETTERS = [
  { t: "N", x: C, y: C - 88, n: true },
  { t: "E", x: C + 88, y: C, n: false },
  { t: "S", x: C, y: C + 88, n: false },
  { t: "W", x: C - 88, y: C, n: false },
];

export function MappingLoader() {
  return (
    <div className={u.mapWrap} role="status" aria-live="polite">
      <div className={u.mapMain}>
      <svg className={u.mapSvg} viewBox="0 0 360 360" aria-hidden="true">
        {NODES.map((n, i) => (
          <line
            key={`e${i}`}
            className={`${u.edge} ${i % 2 ? u.edgeAlt : ""}`}
            style={{ ["--i" as string]: i }}
            x1={C}
            y1={C}
            x2={n.x}
            y2={n.y}
          />
        ))}

        <circle className={u.dialFace} cx={C} cy={C} r={RING} />
        <circle className={u.dialRing} cx={C} cy={C} r={RING + 5} />
        <g className={u.ticks}>
          {TICKS.map((t, i) => (
            <line key={i} className={t.major ? u.tickMajor : u.tick} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
          ))}
        </g>
        {LETTERS.map((l) => (
          <text key={l.t} className={l.n ? u.letterN : u.letter} x={l.x} y={l.y + 5}>
            {l.t}
          </text>
        ))}

        {NODES.map((n, i) => (
          <circle
            key={`n${i}`}
            className={`${u.node} ${i % 2 ? u.nodeAlt : ""}`}
            style={{ ["--i" as string]: i }}
            cx={n.x}
            cy={n.y}
            r="11"
          />
        ))}

        <g className={u.needle}>
          <polygon className={u.needleN} points={`${C},${C - 96} ${C + 12},${C} ${C - 12},${C}`} />
          <polygon className={u.needleS} points={`${C},${C + 96} ${C + 12},${C} ${C - 12},${C}`} />
        </g>

        <circle className={u.you} cx={C} cy={C} r="24" />
        <text className={u.youText} x={C} y={C + 5}>
          You
        </text>
      </svg>
      <p className={u.mapText}>Mapping careers around you…</p>
      </div>
      <MountainArt />
    </div>
  );
}
