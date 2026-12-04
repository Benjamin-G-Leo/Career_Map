"use client";
import { useState } from "react";
import u from "./ui.module.css";

export function ConnectScreen({ onConnect }: { onConnect: (key: string) => Promise<void> }) {
  const [key, setKey] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!key.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      await onConnect(key.trim());
    } catch (err) {
      setError((err as Error).message);
      setBusy(false);
    }
  }

  return (
    <section className={u.hero}>
      <div>
        <h1>Find work that fits the life you want.</h1>
        <p>
          Answer five short steps about what you enjoy, what you want to earn and how much
          learning you&apos;re up for. Career Map suggests 10 to 15 careers, each with pay, outlook
          and next steps.
        </p>
        <p>It runs on your own OpenRouter key and free models only, so nothing is stored.</p>
      </div>
      <form className={u.panel} onSubmit={submit}>
        <h2>Connect your OpenRouter key</h2>
        <label htmlFor="or-key" className={u.fine}>
          Paste a key to start. It stays in this tab and goes only to openrouter.ai.
        </label>
        <input
          id="or-key"
          className={u.input}
          type="password"
          autoComplete="off"
          placeholder="sk-or-…"
          value={key}
          onChange={(e) => setKey(e.target.value)}
        />
        {error && (
          <p className={u.err} role="alert">
            {error}
          </p>
        )}
        <button type="submit" className={u.btn} disabled={busy || !key.trim()}>
          {busy ? "Checking key…" : "Connect and start"}
        </button>
        <p className={u.fine}>
          No key yet?{" "}
          <a href="https://openrouter.ai/keys" target="_blank" rel="noreferrer">
            Create one at openrouter.ai/keys
          </a>
          .
        </p>
      </form>
    </section>
  );
}
