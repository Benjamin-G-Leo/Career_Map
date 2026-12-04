"use client";
import { useState } from "react";
import { DEFAULT_PAY, type Field } from "@/lib/questions";
import u from "./ui.module.css";

const SLIDER_MIN = 20000;
const SLIDER_MAX = 500000;
const PAY_CAP = 10000000; // upper limit for typed amounts

const fmt = (n: number) => n.toLocaleString("en-US");

/** Answers are stored as ", "-joined strings, so keep commas out of custom text. */
const clean = (s: string) => s.replace(/[,;]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 80);

function ChipsInput({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const [draft, setDraft] = useState("");
  const picked = value ? value.split(", ").filter(Boolean) : [];
  const options = field.options ?? [];
  const custom = picked.filter((p) => !options.includes(p));

  const toggle = (o: string) =>
    onChange((picked.includes(o) ? picked.filter((x) => x !== o) : [...picked, o]).join(", "));
  const add = () => {
    const c = clean(draft);
    if (c && !picked.some((p) => p.toLowerCase() === c.toLowerCase())) onChange([...picked, c].join(", "));
    setDraft("");
  };

  return (
    <div className={u.stack}>
      <div className={u.chips}>
        {options.map((o) => (
          <button key={o} type="button" className={u.chip} aria-pressed={picked.includes(o)} onClick={() => toggle(o)}>
            {o}
          </button>
        ))}
        {custom.map((c) => (
          <button key={c} type="button" className={u.chip} aria-pressed="true" onClick={() => toggle(c)} aria-label={`Remove ${c}`}>
            {c} <span aria-hidden="true">×</span>
          </button>
        ))}
      </div>
      <div className={u.addRow}>
        <input
          className={u.input}
          type="text"
          value={draft}
          maxLength={80}
          placeholder="Add your own…"
          aria-label={`Add your own: ${field.label}`}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <button type="button" className={u.btnGhost} disabled={!clean(draft)} onClick={add}>
          Add
        </button>
      </div>
    </div>
  );
}

function ChoiceInput({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const options = field.options ?? [];
  const isCustomValue = value !== "" && !options.includes(value);
  const [otherOn, setOtherOn] = useState(isCustomValue);
  const other = otherOn || isCustomValue;
  // Long lists read better as compact pills than as one row per option.
  const compact = options.length > 12;
  const cls = compact ? u.chip : u.choice;
  const tick = compact ? null : <span className={u.tick} aria-hidden="true" />;

  return (
    <div className={u.stack}>
      <div className={compact ? u.chips : u.choices} role="group" aria-label={field.label}>
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className={cls}
            aria-pressed={!other && value === o}
            onClick={() => {
              setOtherOn(false);
              onChange(o);
            }}
          >
            {tick}
            {o}
          </button>
        ))}
        <button
          type="button"
          className={cls}
          aria-pressed={other}
          onClick={() => {
            setOtherOn(true);
            if (!isCustomValue) onChange("");
          }}
        >
          {tick}
          Something else
        </button>
      </div>
      {other && (
        <input
          className={u.input}
          type="text"
          autoFocus
          maxLength={120}
          value={isCustomValue ? value : ""}
          placeholder="Describe it in your own words…"
          aria-label={`Your own answer: ${field.label}`}
          onChange={(e) => onChange(e.target.value.replace(/;+/g, " "))}
        />
      )}
    </div>
  );
}

function SalaryInput({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const [draft, setDraft] = useState<string | null>(null);
  const flexible = value === "";
  const amount = flexible ? Number(DEFAULT_PAY) : Number(value);

  const commit = (raw: string) => {
    const digits = raw.replace(/\D/g, "");
    if (!digits) {
      setDraft("");
      return;
    }
    const n = Math.min(PAY_CAP, Number(digits));
    setDraft(fmt(n));
    onChange(String(n));
  };

  return (
    <div className={u.stack}>
      <label className={u.moneyBox}>
        <span aria-hidden="true">$</span>
        <input
          className={u.moneyInput}
          type="text"
          inputMode="numeric"
          disabled={flexible}
          value={flexible ? "" : (draft ?? fmt(amount))}
          placeholder="Flexible"
          aria-label={`${field.label}, in US dollars per year`}
          onChange={(e) => commit(e.target.value)}
          onBlur={() => setDraft(null)}
        />
        <span className={u.per}>per year</span>
      </label>
      <input
        className={u.range}
        type="range"
        min={SLIDER_MIN}
        max={SLIDER_MAX}
        step={5000}
        disabled={flexible}
        value={Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, amount))}
        onChange={(e) => {
          setDraft(null);
          onChange(e.target.value);
        }}
        aria-label={`${field.label}, slider up to $${fmt(SLIDER_MAX)}`}
      />
      <p className={u.hint}>
        The slider goes up to ${fmt(SLIDER_MAX)}. Type an amount for anything higher, up to ${fmt(PAY_CAP)}.
      </p>
      <label className={u.flex}>
        <input
          type="checkbox"
          checked={flexible}
          onChange={(e) => {
            setDraft(null);
            onChange(e.target.checked ? "" : DEFAULT_PAY);
          }}
        />
        I&apos;m flexible on pay
      </label>
    </div>
  );
}

export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: string;
  onChange: (v: string) => void;
}) {
  let input;
  switch (field.kind) {
    case "chips":
      input = <ChipsInput field={field} value={value} onChange={onChange} />;
      break;
    case "choice":
      input = <ChoiceInput field={field} value={value} onChange={onChange} />;
      break;
    case "salary":
      input = <SalaryInput field={field} value={value} onChange={onChange} />;
      break;
    case "textarea":
      input = (
        <textarea className={u.area} value={value} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
      );
      break;
    default:
      input = (
        <input className={u.input} type="text" value={value} placeholder={field.placeholder} onChange={(e) => onChange(e.target.value)} />
      );
  }

  return (
    <fieldset className={u.field}>
      <legend className={u.label}>{field.label}</legend>
      {field.hint && <p className={u.hint}>{field.hint}</p>}
      {input}
    </fieldset>
  );
}
