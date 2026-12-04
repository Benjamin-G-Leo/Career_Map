import u from "./ui.module.css";

const NODES = Array.from({ length: 8 }, (_, i) => {
  const a = (i / 8) * Math.PI * 2 - Math.PI / 2;
  const r = i % 2 ? 92 : 112;
  return { x: 230 + Math.cos(a) * r * 1.5, y: 140 + Math.sin(a) * r * 0.95 };
});

export function MappingLoader() {
  return (
    <div className={u.mapWrap} role="status" aria-live="polite">
      <svg className={u.mapSvg} viewBox="0 0 460 280" aria-hidden="true">
        {NODES.map((n, i) => (
          <line key={`e${i}`} className={u.edge} style={{ ["--i" as string]: i }} x1="230" y1="140" x2={n.x} y2={n.y} />
        ))}
        {NODES.map((n, i) => (
          <circle key={`n${i}`} className={u.node} style={{ ["--i" as string]: i }} cx={n.x} cy={n.y} r="11" />
        ))}
        <circle className={u.you} cx="230" cy="140" r="26" />
        <text className={u.youText} x="230" y="145">You</text>
      </svg>
      <p className={u.mapText}>Mapping careers around you…</p>
    </div>
  );
}
