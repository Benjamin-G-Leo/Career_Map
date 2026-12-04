"use client";
import { DEFAULT_PAY, type Field } from "@/lib/questions";
import u from "./ui.module.css";

export function FieldInput({
  field,
  value,
  onChange,
}: {
  field: Field;
  value: string;
  onChange: (v: string) => void;
}) {
  const picked = value ? value.split(", ").filter(Boolean) : [];
  const toggle = (o: string) =>
    onChange((picked.includes(o) ? picked.filter((x) => x !== o) : [...picked, o]).join(", "));

  let input;
  switch (field.kind) {
    case "chips":
      input = (
        <div className={u.chips}>
          {field.options!.map((o) => (
            <button key={o} type="button" className={u.chip} aria-pressed={picked.includes(o)} onClick={() => toggle(o)}>
              {o}
            </button>
          ))}
        </div>
      );
      break;
    case "choice":
      input = (
        <div className={u.choices}>
          {field.options!.map((o) => (
            <button key={o} type="button" className={u.choice} aria-pressed={value === o} onClick={() => onChange(o)}>
              <span className={u.tick} aria-hidden="true" />
              {o}
            </button>
          ))}
        </div>
      );
      break;
    case "salary": {
      const flexible = value === "";
      input = (
        <>
          <p className={u.money} aria-live="polite">
            {flexible ? "Flexible" : `$${Number(value).toLocaleString("en-US")}`}
          </p>
          <input
            className={u.range}
            type="range"
            min={30000}
            max={250000}
            step={5000}
            disabled={flexible}
            value={flexible ? DEFAULT_PAY : value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={field.label}
          />
          <label className={u.flex}>
            <input type="checkbox" checked={flexible} onChange={(e) => onChange(e.target.checked ? "" : DEFAULT_PAY)} />
            I&apos;m flexible on pay
          </label>
        </>
      );
      break;
    }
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
