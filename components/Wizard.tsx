"use client";
import { useState } from "react";
import { STEPS, canContinue } from "@/lib/questions";
import { FieldInput } from "./FieldInput";
import u from "./ui.module.css";

export function Wizard({
  answers,
  setAnswer,
  models,
  model,
  setModel,
  web,
  setWeb,
  initialStep,
  onStepChange,
  onFinish,
}: {
  answers: Record<string, string>;
  setAnswer: (id: string, v: string) => void;
  models: { id: string; name: string }[];
  model: string;
  setModel: (m: string) => void;
  web: boolean;
  setWeb: (w: boolean) => void;
  initialStep: number;
  onStepChange: (step: number) => void;
  onFinish: () => void;
}) {
  const [i, setI] = useState(initialStep);
  const [dir, setDir] = useState<"fwd" | "back">("fwd");
  const step = STEPS[i];
  const last = i === STEPS.length - 1;

  const go = (n: number) => {
    setDir(n > i ? "fwd" : "back");
    setI(n);
    onStepChange(n);
  };

  return (
    <div>
      <ol className={u.route} aria-label="Progress">
        {STEPS.map((s, n) => (
          <li key={s.id} className={`${u.stop} ${n < i ? u.done : ""} ${n === i ? u.now : ""}`}>
            <button
              type="button"
              className={u.dot}
              disabled={n >= i}
              onClick={() => go(n)}
              aria-label={`${n < i ? "Go back to" : "Step"} ${n + 1}: ${s.short}`}
              aria-current={n === i ? "step" : undefined}
            >
              {n < i ? "✓" : n + 1}
            </button>
            <span className={u.stopName}>{s.short}</span>
          </li>
        ))}
      </ol>

      <div className={u.stage}>
        <div key={step.id} className={dir === "fwd" ? u.slideFwd : u.slideBack}>
          <h1>{step.title}</h1>
          <p className={u.blurb}>{step.blurb}</p>
          <div className={u.fields}>
            {step.fields.map((f) => (
              <FieldInput key={f.id} field={f} value={answers[f.id] ?? ""} onChange={(v) => setAnswer(f.id, v)} />
            ))}
          </div>

          {last && (
            <div className={u.finish}>
              <label>
                Model
                <select value={model} onChange={(e) => setModel(e.target.value)}>
                  {models.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                <input type="checkbox" checked={web} onChange={(e) => setWeb(e.target.checked)} />
                Search the web (costs credits, even on free models)
              </label>
            </div>
          )}

          <div className={u.nav}>
            <button type="button" className={u.btnGhost} disabled={i === 0} onClick={() => go(i - 1)}>
              Back
            </button>
            <span className={u.spacer} />
            {last ? (
              <button type="button" className={u.btn} onClick={onFinish}>
                Find my careers
              </button>
            ) : (
              <button type="button" className={u.btn} disabled={!canContinue(i, answers)} onClick={() => go(i + 1)}>
                Continue
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
