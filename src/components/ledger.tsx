/** Shared result pieces used by the calculators (no hooks, safe in server and client components). */

export interface LedgerRow {
  label: React.ReactNode;
  sub?: React.ReactNode;
  values: string[];
  /** Money leaving the pay: shown in rust with a minus sign. */
  out?: boolean;
  total?: boolean;
}

export function LedgerTable({ cols, rows, className = "" }: { cols: string[]; rows: LedgerRow[]; className?: string }) {
  return (
    <div className={`scroll-x ${className}`}>
      <table className="ledger text-[0.92rem] sm:text-base">
        {cols.length > 0 && (
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Item</span>
              </th>
              {cols.map((c) => (
                <th key={c} scope="col" className="amt kicker">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={r.total ? "total" : undefined}>
              <th scope="row">
                {r.label}
                {r.sub && <span className="sub">{r.sub}</span>}
              </th>
              {r.values.map((v, j) => (
                <td key={j} className={`amt ${r.out ? "out" : ""}`}>
                  {r.out ? "−" : ""}
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function BigFigure({ kicker, value, suffix, sub }: { kicker: string; value: string; suffix?: string; sub?: React.ReactNode }) {
  return (
    <>
      <p className="kicker">{kicker}</p>
      <p className="figure mt-3 text-[2.4rem] sm:text-6xl">
        {value}
        {suffix && <span className="ml-2 font-sans text-base font-normal tracking-normal text-ink-3">{suffix}</span>}
      </p>
      {sub && <p className="mt-2 text-sm text-ink-2">{sub}</p>}
    </>
  );
}

export function Facts({ items }: { items: { label: string; value: string }[] }) {
  return (
    <dl className="mt-5 grid grid-cols-2 gap-3 border-b border-rule pb-5 text-sm sm:grid-cols-3">
      {items.map((f, i) => (
        <div key={f.label} className={i === 0 && items.length === 3 ? "col-span-2 sm:col-span-1" : undefined}>
          <dt className="text-ink-3">{f.label}</dt>
          <dd className="mt-1 font-semibold">{f.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Two-panel calculator layout: inputs left, result right (stacked on phones). */
export function CalcGrid({ form, result }: { form: React.ReactNode; result: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form className="panel space-y-5 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Inputs">
        {form}
      </form>
      <section className="panel p-5 sm:p-6" aria-live="polite" aria-label="Result">
        {result}
      </section>
    </div>
  );
}
