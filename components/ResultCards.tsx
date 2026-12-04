"use client";
import type { Career } from "@/lib/openrouter";
import u from "./ui.module.css";

const list = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
const isUrl = (s: string) => /^https?:\/\//i.test(s);

/** Pull one or two dollar amounts out of text like "$90,000 - $130,000" or "$90k-$130k". */
function parsePay(text: string): [number, number] | null {
  const nums = [...String(text).matchAll(/\$?\s?(\d[\d,]*(?:\.\d+)?)\s?(k)?/gi)]
    .map((m) => {
      const n = parseFloat(m[1].replace(/,/g, ""));
      return m[2] ? n * 1000 : n;
    })
    .filter((n) => n >= 10000 && n <= 10000000);
  if (!nums.length) return null;
  return [Math.min(...nums), Math.max(...nums)];
}

function outlookKind(text: string): { cls: string; label: string } {
  const t = String(text).toLowerCase();
  if (/declin|decreas|shrink|fewer|slow/.test(t)) return { cls: u.down, label: "Declining" };
  if (/grow|rising|strong|high demand|increas|faster|expand/.test(t)) return { cls: u.good, label: "Growing" };
  return { cls: u.steady, label: "Steady" };
}

const MIN = 20000;
const BASE_MAX = 250000;

/** Scale each bar to fit its own range and your target, so large salaries still show. */
function scaleFor(range: [number, number], target: number | null) {
  const max = Math.max(BASE_MAX, range[1] * 1.15, (target ?? 0) * 1.1);
  return (n: number) => `${Math.max(0, Math.min(100, ((n - MIN) / (max - MIN)) * 100))}%`;
}

export function ResultCards({
  careers,
  target,
  onEdit,
  onRestart,
}: {
  careers: Career[];
  target: number | null;
  onEdit: () => void;
  onRestart: () => void;
}) {
  return (
    <section>
      <div className={u.resHead}>
        <div>
          <h1>Your careers</h1>
          <p>{careers.length} ideas based on your answers.</p>
        </div>
        <div className={u.topActions}>
          <button type="button" className={u.btnGhost} onClick={onEdit}>
            Edit answers
          </button>
          <button type="button" className={u.btnGhost} onClick={onRestart}>
            Start over
          </button>
        </div>
      </div>

      <div className={u.grid}>
        {careers.map((c, i) => {
          const range = parsePay(c.salaryRange);
          const o = outlookKind(c.outlook);
          const sources = list(c.sources).filter(isUrl);
          return (
            <article key={`${c.title}-${i}`} className={u.card} style={{ ["--i" as string]: i }}>
              <div className={u.cardTop}>
                <h3>{c.title}</h3>
                <span className={`${u.badge} ${o.cls}`}>{o.label}</span>
              </div>
              <p className={u.why}>{c.why}</p>
              <div className={u.pay}>
                <div className={u.payTop}>
                  <span>Salary</span>
                  <strong>{c.salaryRange}</strong>
                </div>
                {range && (() => {
                  const pct = scaleFor(range, target);
                  return (
                    <div className={u.bar} aria-hidden="true">
                      <div className={u.fill} style={{ left: pct(range[0]), width: `calc(${pct(range[1])} - ${pct(range[0])} + 6px)` }} />
                      {target !== null && <div className={u.mark} style={{ left: pct(target) }} title="Your target" />}
                    </div>
                  );
                })()}
                {range && target !== null && <span className={u.markLabel}>Marker: your target</span>}
              </div>
              <p className={u.edu}>
                <strong>Education:</strong> {c.education}
              </p>
              <p className={u.outlook}>{c.outlook}</p>
              <details className={u.more}>
                <summary>Next steps</summary>
                <ol>
                  {list(c.nextSteps).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
                {sources.length > 0 && (
                  <ul className={u.src}>
                    {sources.map((s) => (
                      <li key={s}>
                        <a href={s} target="_blank" rel="noreferrer">
                          {s}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </details>
            </article>
          );
        })}
      </div>
      <p className={u.disclaimer}>
        These are AI-generated estimates, not verified salary data. Check them before you decide.
      </p>
    </section>
  );
}
