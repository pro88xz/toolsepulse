"use client";

import { useState, useSyncExternalStore } from "react";
import { formatTyped } from "@/lib/format";
import { markCalculatorUse, track } from "@/lib/analytics";

let cache: { path: string; search: string } | undefined;
const noop = () => () => {};

/**
 * The query string the current page was opened with, or null until the page has hydrated.
 * Server render and hydration see null, so markup matches; the client then re-renders with the real value.
 * Cached per path, so the value stays fixed for the life of the page.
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

/**
 * The query string that reproduces the calculator's current inputs, for "Copy link" and WhatsApp sharing.
 * The address bar itself is never rewritten: that kept the typed figures out of browser history and out of
 * Google Analytics, which treats every address change as a new page view.
 */
export function shareQuery(params: Record<string, string | number | boolean | undefined>, enabled: boolean): string {
  if (!enabled) return "";
  return new URLSearchParams(
    Object.entries(params)
      .filter(([, v]) => v !== undefined && v !== "" && v !== 0 && v !== false)
      .map(([k, v]) => [k, String(v)]),
  ).toString();
}

function shareUrl(query: string): string {
  return `${window.location.origin}${window.location.pathname}${query ? `?${query}` : ""}`;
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
          onChange={(e) => {
            markCalculatorUse();
            onChange(e.target.value.replace(/[^0-9.,]/g, ""));
          }}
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
        <button key={o.value} type="button" aria-pressed={value === o.value} onClick={() => {
            markCalculatorUse();
            onChange(o.value);
          }}>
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
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => {
          markCalculatorUse();
          onChange(e.target.checked);
        }}
      />
      <span>{children}</span>
    </label>
  );
}

export function ShareRow({ text, query = "" }: { text: string; query?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="no-print mt-6 flex flex-wrap gap-2">
      <a
        className="btn"
        href={`https://wa.me/?text=${encodeURIComponent(text)}`}
        target="_blank"
        rel="noopener"
        onClick={(e) => {
          track("share", { method: "whatsapp", content_type: "calculator" });
          e.currentTarget.href = `https://wa.me/?text=${encodeURIComponent(`${text} ${shareUrl(query)}`)}`;
        }}
      >
        Share on WhatsApp
      </a>
      <button
        type="button"
        className="btn"
        onClick={async () => {
          try {
            track("share", { method: "copy_link", content_type: "calculator" });
            await navigator.clipboard.writeText(shareUrl(query));
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          } catch {
            /* clipboard blocked — nothing to do */
          }
        }}
      >
        {copied ? "Link copied" : "Copy link"}
      </button>
      <button
        type="button"
        className="btn"
        onClick={() => {
          track("print", { content_type: "calculator" });
          window.print();
        }}
      >
        Print
      </button>
    </div>
  );
}
