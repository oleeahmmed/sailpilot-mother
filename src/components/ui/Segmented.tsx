"use client";

export type SegOption<T extends string> = { value: T; label: string };

/** A pressed-state button group, used for every small toggle on the site. */
export function Segmented<T extends string>({
  options, value, onChange, label, className = "", id,
}: {
  options: SegOption<T>[];
  value: T | null;
  onChange: (v: T) => void;
  label: string;
  className?: string;
  id?: string;
}) {
  return (
    <div className={`seg ${className}`.trim()} id={id} role="group" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" data-v={o.value} aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}
