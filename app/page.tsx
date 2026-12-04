"use client";
import { useCallback, useEffect, useState } from "react";
import { Career, checkKey, listFreeModels, recommend } from "@/lib/openrouter";
import { DEFAULT_PAY, STEPS, buildProfile } from "@/lib/questions";
import { ConnectScreen } from "@/components/ConnectScreen";
import { Wizard } from "@/components/Wizard";
import { MappingLoader } from "@/components/MappingLoader";
import { ResultCards } from "@/components/ResultCards";
import { ThemeToggle } from "@/components/ThemeToggle";
import { AuroraBackground } from "@/components/AuroraBackground";
import { Splash } from "@/components/MountainArt";
import { INTRO_MS } from "@/lib/intro";
import u from "@/components/ui.module.css";
import s from "./page.module.css";

const KEY = "career-map-openrouter-key";
type Phase = "connect" | "wizard" | "writing" | "results";

// Extra time the loading screen stays up after the careers arrive (not applied to errors).
const LOADING_EXTRA_MS = 2000;

// The intro artwork plays for INTRO_MS (see lib/intro.ts) the first time the page opens in a tab.
const INTRO_KEY = "career-map-intro-seen";

export default function Home() {
  const [phase, setPhase] = useState<Phase>("connect");
  const [key, setKey] = useState("");
  const [models, setModels] = useState<{ id: string; name: string }[]>([]);
  const [model, setModel] = useState("");
  const [web, setWeb] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({ pay: DEFAULT_PAY });
  const [careers, setCareers] = useState<Career[]>([]);
  const [startStep, setStartStep] = useState(0);
  const [step, setStep] = useState(0); // the wizard step you're on, which nudges the aurora
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const [intro, setIntro] = useState(true); // the first-visit artwork; true on the server render

  // Ends the intro, and remembers it for this tab. The flag is written here, not at the
  // start, so reloading mid-intro plays it again.
  function endIntro() {
    sessionStorage.setItem(INTRO_KEY, "1");
    setIntro(false);
  }

  async function connect(k: string) {
    await checkKey(k);
    const m = await listFreeModels(k);
    if (!m.length) throw new Error("No free models are available right now.");
    sessionStorage.setItem(KEY, k);
    setKey(k);
    setModels(m);
    setModel(m[0].id);
    setPhase("wizard");
  }

  useEffect(() => {
    // First open in this tab: show the artwork for INTRO_MS. Later loads in the same tab skip it.
    const seen = sessionStorage.getItem(INTRO_KEY) === "1";
    const introTimer = window.setTimeout(endIntro, seen ? 0 : INTRO_MS);

    const saved = sessionStorage.getItem(KEY);
    (async () => {
      if (saved) {
        try {
          await checkKey(saved);
          const m = await listFreeModels(saved);
          if (m.length) {
            setKey(saved);
            setModels(m);
            setModel(m[0].id);
            setPhase("wizard");
          }
        } catch {
          sessionStorage.removeItem(KEY);
        }
      }
      setReady(true);
    })();
    return () => window.clearTimeout(introTimer);
  }, []);

  async function find() {
    setPhase("writing");
    setError("");
    try {
      const c = await recommend(key, model, buildProfile(answers), web);
      if (!c.length) throw new Error("The model returned no careers. Try another model.");
      // Keep the loading screen up a little longer once the answer is in.
      await new Promise((resolve) => setTimeout(resolve, LOADING_EXTRA_MS));
      setCareers(c);
      setPhase("results");
    } catch (e) {
      setError((e as Error).message);
      setStartStep(STEPS.length - 1);
      setPhase("wizard");
    }
  }

  function changeKey() {
    sessionStorage.removeItem(KEY);
    setKey("");
    setModels([]);
    setPhase("connect");
  }

  const target = answers.pay ? Number(answers.pay) : null;

  // How far along you are, 0 to 6: 0 on connect, 1-5 per step, 5 while the model
  // works, 6 on the results. The aurora drifts a little further at each stage.
  const reached = phase === "connect" ? 0 : phase === "wizard" ? step + 1 : phase === "writing" ? 5 : 6;

  // The artwork covers the page until both the intro time is up and the saved-key check is done.
  const showSplash = intro || !ready;

  // When the splash ends, keep it mounted for LEAVE_MS so it can dissolve while the page rises in.
  // (State is updated during render, React's supported way to react to a value changing.)
  const [wasSplash, setWasSplash] = useState(showSplash);
  const [leaving, setLeaving] = useState(false);
  if (wasSplash !== showSplash) {
    setWasSplash(showSplash);
    setLeaving(!showSplash);
  }
  const finishLeaving = useCallback(() => setLeaving(false), []);

  return (
    <>
    <AuroraBackground reached={reached} />
    <div className={u.shell}>
      <header className={u.top}>
        <div className={u.brand}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <path d="m15.5 8.5-2 5-5 2 2-5z" />
          </svg>
          Career Map
        </div>
        <div className={u.topActions}>
          {phase !== "connect" && (
            <button type="button" className={u.textBtn} onClick={changeKey}>
              Use a different key
            </button>
          )}
          <ThemeToggle />
        </div>
      </header>

      <main>
        {(showSplash || leaving) && <Splash onSkip={endIntro} leaving={leaving && !showSplash} onGone={finishLeaving} />}
        {!showSplash && <div className={s.enter}>
        {error && (
          <p className={s.alert} role="alert">
            {error}
          </p>
        )}
        {phase === "connect" && <ConnectScreen onConnect={connect} />}
        {phase === "wizard" && (
          <Wizard
            key={startStep}
            answers={answers}
            setAnswer={(id, v) => setAnswers((a) => ({ ...a, [id]: v }))}
            models={models}
            model={model}
            setModel={setModel}
            web={web}
            setWeb={setWeb}
            initialStep={startStep}
            onStepChange={setStep}
            onFinish={find}
          />
        )}
        {phase === "writing" && <MappingLoader />}
        {phase === "results" && (
          <ResultCards
            careers={careers}
            target={target}
            onEdit={() => {
              setStartStep(STEPS.length - 1);
              setStep(STEPS.length - 1);
              setPhase("wizard");
            }}
            onRestart={() => {
              setAnswers({ pay: DEFAULT_PAY });
              setStartStep(0);
              setStep(0);
              setPhase("wizard");
            }}
          />
        )}
        </div>}
      </main>
    </div>
    </>
  );
}
