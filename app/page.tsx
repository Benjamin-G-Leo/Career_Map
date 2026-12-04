"use client";
import { useEffect, useState } from "react";
import { Career, Profile, listFreeModels, recommend } from "@/lib/openrouter";
import styles from "./page.module.css";

const KEY = "career-map-openrouter-key";

export default function Home() {
  const [key, setKey] = useState("");
  const [models, setModels] = useState<{ id: string; name: string }[]>([]);
  const [model, setModel] = useState("");
  const [web, setWeb] = useState(false);
  const [profile, setProfile] = useState<Profile>({
    interests: "", minSalary: "", education: "", location: "", extra: "",
  });
  const [careers, setCareers] = useState<Career[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = sessionStorage.getItem(KEY);
    if (saved) connect(saved);
  }, []);

  async function connect(k: string) {
    setError("");
    try {
      const m = await listFreeModels(k);
      if (!m.length) throw new Error("No free models available.");
      sessionStorage.setItem(KEY, k);
      setKey(k); setModels(m); setModel(m[0].id);
    } catch (e) {
      setError((e as Error).message);
    }
  }

  async function go() {
    setBusy(true); setError(""); setCareers([]);
    try { setCareers(await recommend(key, model, profile, web)); }
    catch (e) { setError((e as Error).message); }
    setBusy(false);
  }

  const set = (f: keyof Profile) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setProfile({ ...profile, [f]: e.target.value });

  return (
    <main className={styles.main}>
      <h1>Career Map</h1>
      {!models.length ? (
        <section key="connect">
          <p>Bring your own OpenRouter key. It stays in this browser tab only and is sent only to openrouter.ai. Only free models are used.</p>
          <input type="password" placeholder="sk-or-..." onChange={(e) => setKey(e.target.value)} />
          <button onClick={() => connect(key)}>Connect</button>
        </section>
      ) : (
        <section key="profile">
          <textarea placeholder="Your interests (e.g. design, biology, helping people)" value={profile.interests} onChange={set("interests")} />
          <input placeholder="Minimum yearly salary (e.g. $70,000)" value={profile.minSalary} onChange={set("minSalary")} />
          <input placeholder="Education you'd pursue (e.g. 4-year degree)" value={profile.education} onChange={set("education")} />
          <input placeholder="Location" value={profile.location} onChange={set("location")} />
          <textarea placeholder="Anything else" value={profile.extra} onChange={set("extra")} />
          <select value={model} onChange={(e) => setModel(e.target.value)}>
            {models.map((m) => <option key={m.id} value={m.id}>{m.name}</option>)}
          </select>
          <label>
            <input type="checkbox" checked={web} onChange={(e) => setWeb(e.target.checked)} />
            {" "}Search the web (OpenRouter charges credits for this, even on free models)
          </label>
          <button disabled={busy || !profile.interests} onClick={go}>
            {busy ? "Thinking…" : "Find careers"}
          </button>
        </section>
      )}
      {error && <p role="alert">{error}</p>}
      {careers.map((c) => (
        <article key={c.title}>
          <h2>{c.title}</h2>
          <p>{c.why}</p>
          <p><b>Salary:</b> {c.salaryRange} · <b>Education:</b> {c.education}</p>
          <p><b>Outlook:</b> {c.outlook}</p>
          <ul>{c.nextSteps?.map((s) => <li key={s}>{s}</li>)}</ul>
          {c.sources?.map((s) => <div key={s}><a href={s} target="_blank" rel="noreferrer">{s}</a></div>)}
        </article>
      ))}
    </main>
  );
}
