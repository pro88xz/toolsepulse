"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { formatTyped } from "@/lib/format";

let cache: { path: string; search: string } | undefined;
const noop = () => () => {};

/**
 * The query string the current page was opened with, or null until the page has hydrated.
 * Server render and hydration see null, so markup matches; the client then re-renders with the real value.
 * Cached per path, so a calculator writing to the address bar does not feed back into this value.
 */
export function useInitialSearch(): string | null {
  return useSyncExternalStore(
    noop,
    () => {
      if (cache?.path !== window.location.pathname) cache = { path: window.location.pathname, search: window.location.search };
      return cache.search;
    },
    () => null,
  );
}

/** Keep the address bar in sync with the calculator so the link can be shared. */
export function useUrlSync(params: Record<string, string | number | boolean | undefined>, enabled: boolean) {
  const query = new URLSearchParams(
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== "" && v !== 0 && v !== false)
      .map(([k, v]) => [k, String(v)]),
  ).toString();
  useEffect(() => {
    if (!enabled) return;
    const url = `${window.location.pathname}${query ? `?${query}` : ""}`;
    window.history.replaceState(window.history.state, "", url);
  }, [query, enabled]);
}

export function MoneyInput({
  id,
  label,
  unit,
  value,
  onChange,
  hint,
  large,
  placeholder = "0",
}: {
  id: string;
  label: string;
  unit: string;
  value: string;
  onChange: (v: string) => void;
  hint?: React.ReactNode;
  large?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className={`input ${large ? "input-lg" : ""}`}>
        <span className="unit" aria-hidden="true">
          {unit}
        </span>
        <input
          id={id}
          inputMode="decimal"
          autoComplete="off"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^0-9.,]/g, ""))}
          onBlur={() => onChange(formatTyped(value))}
        />
      </div>
      {hint && <span className="field-hint">{hint}</span>}
    </div>
  );
}

export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <div role="group" aria-label={label} className="seg">
      {options.map((o) => (
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Check({
  id,
  checked,
  onChange,
  children,
}: {
  id: string;
  checked: boolean;
  onChange: (v: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label htmlFor={id} className="check">
      <input id={id} type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export function ShareRow({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="no-print mt-6 flex flex-wrap gap-2">
      <a
        className="btn"
        href={`https://wa.me/?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${text} ${window.location.href}`)}`;
        }}
      >
        Share on WhatsApp
      </a>
      <button
        type="button"
        className="btn"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard blocked — nothing to do */
          }
        }}
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
      <button type="button" className="btn" onClick={() => window.print()}>
        Print
      </button>
    </div>
  );
}
