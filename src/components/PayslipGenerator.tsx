"use client";

import { useMemo, useState } from "react";
import { nigeriaPaye2026, NG_PENSION_EMPLOYER_RATE } from "@/lib/tax/nigeria";
import { ghanaPaye } from "@/lib/tax/ghana";
import { formatTyped, money, parseAmount } from "@/lib/format";
import { Check, MoneyInput } from "./calc-kit";
import { markCalculatorUse, track } from "@/lib/analytics";

type Country = "ng" | "gh";

interface Line {
  label: string;
  amount: number;
}

function TextInput({ id, label, value, onChange, placeholder }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      <div className="input">
        <input
          id={id}
          value={value}
          placeholder={placeholder}
          onChange={(e) => {
            markCalculatorUse();
            onChange(e.target.value.slice(0, 80));
          }}
        />
      </div>
    </div>
  );
}

export default function PayslipGenerator({ country }: { country: Country }) {
  const ng = country === "ng";
  const unit = ng ? "₦" : "GH₵";
  const fmt = (n: number) => money(country, n);

  const [employer, setEmployer] = useState("");
  const [employee, setEmployee] = useState("");
  const [staffId, setStaffId] = useState("");
  const [role, setRole] = useState("");
  const [period, setPeriod] = useState("December 2026");
  const [basic, setBasic] = useState(formatTyped(ng ? "180000" : "4000"));
  const [housing, setHousing] = useState(formatTyped(ng ? "70000" : ""));
  const [transport, setTransport] = useState(formatTyped(ng ? "50000" : "500"));
  const [other, setOther] = useState("");
  const [contrib, setContrib] = useState(true);
  const [nhf, setNhf] = useState(false);
  const [extraLabel, setExtraLabel] = useState("");
  const [extra, setExtra] = useState("");

  const b = parseAmount(basic);
  const h = parseAmount(housing);
  const t = parseAmount(transport);
  const o = parseAmount(other);
  const x = parseAmount(extra);

  const slip = useMemo(() => {
    const earnings: Line[] = [
      { label: "Basic salary", amount: b },
      ...(h > 0 ? [{ label: "Housing allowance", amount: h }] : []),
      ...(t > 0 ? [{ label: "Transport allowance", amount: t }] : []),
      ...(o > 0 ? [{ label: "Other allowances", amount: o }] : []),
    ];
    const gross = b + h + t + o;
    const deductions: Line[] = [];
    const employerLines: Line[] = [];
    if (ng) {
      const r = nigeriaPaye2026({
        grossAnnual: gross * 12,
        pension: contrib,
        pensionableAnnual: (b + h + t) * 12,
        nhfBasicAnnual: nhf ? b * 12 : 0,
      });
      r.payrollDeductions.forEach((l) => deductions.push({ label: l.label, amount: l.amount / 12 }));
      deductions.push({ label: "PAYE income tax", amount: r.taxAnnual / 12 });
      if (contrib) employerLines.push({ label: "Employer pension (10%)", amount: (b + h + t) * NG_PENSION_EMPLOYER_RATE });
    } else {
      const r = ghanaPaye({ basicMonthly: b, allowancesMonthly: h + t + o, ssnit: contrib, schedule: "sep-2026" });
      if (contrib) deductions.push({ label: "SSNIT (5.5% of basic)", amount: r.ssnitEmployee });
      deductions.push({ label: "PAYE income tax", amount: r.payeMonthly });
      if (contrib) employerLines.push({ label: "Employer SSNIT (13% of basic)", amount: r.ssnitEmployer });
    }
    if (x > 0) deductions.push({ label: extraLabel.trim() || "Other deduction", amount: x });
    const totalDeductions = deductions.reduce((s, l) => s + l.amount, 0);
    return { earnings, gross, deductions, totalDeductions, net: gross - totalDeductions, employerLines };
  }, [ng, b, h, t, o, contrib, nhf, x, extraLabel]);

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <form className="panel no-print space-y-5 p-5 sm:p-6" onSubmit={(e) => e.preventDefault()} aria-label="Payslip details">
        <p className="kicker">Details</p>
        <TextInput id="ps-employer" label="Employer name" value={employer} onChange={setEmployer} placeholder="Company Ltd" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextInput id="ps-employee" label="Employee name" value={employee} onChange={setEmployee} />
          <TextInput id="ps-id" label="Staff ID" value={staffId} onChange={setStaffId} />
          <TextInput id="ps-role" label="Job title" value={role} onChange={setRole} />
          <TextInput id="ps-period" label="Pay period" value={period} onChange={setPeriod} />
        </div>
        <p className="kicker pt-2">Monthly earnings</p>
        <MoneyInput id="ps-basic" label="Basic salary" unit={unit} value={basic} onChange={setBasic} />
        {ng && <MoneyInput id="ps-housing" label="Housing allowance" unit={unit} value={housing} onChange={setHousing} />}
        <MoneyInput id="ps-transport" label="Transport allowance" unit={unit} value={transport} onChange={setTransport} />
        <MoneyInput id="ps-other" label="Other allowances" unit={unit} value={other} onChange={setOther} />
        <p className="kicker pt-2">Deductions</p>
        <Check id="ps-contrib" checked={contrib} onChange={setContrib}>
          {ng ? "Pension, 8% of basic + housing + transport" : "SSNIT, 5.5% of basic salary"}
        </Check>
        {ng && (
          <Check id="ps-nhf" checked={nhf} onChange={setNhf}>
            National Housing Fund, 2.5% of basic
          </Check>
        )}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <TextInput id="ps-extra-label" label="Other deduction (name)" value={extraLabel} onChange={setExtraLabel} placeholder="Staff loan" />
          <MoneyInput id="ps-extra" label="Other deduction (amount)" unit={unit} value={extra} onChange={setExtra} />
        </div>
        <p className="text-xs text-ink-3">PAYE is worked out automatically with the {ng ? "Nigeria Tax Act 2025 bands" : "Ghana PAYE bands in force from 1 September 2026"}. Nothing you type is stored.</p>
      </form>

      <div>
        <article className="payslip" aria-label="Payslip preview">
          <header className="payslip-head">
            <div>
              <p className="payslip-employer">{employer || "Employer name"}</p>
              <p className="payslip-sub">Payslip · {period || "Pay period"}</p>
            </div>
            <span className="payslip-tag">{ng ? "NG" : "GH"}</span>
          </header>
          <dl className="payslip-meta">
            <div>
              <dt>Employee</dt>
              <dd>{employee || "—"}</dd>
            </div>
            <div>
              <dt>Staff ID</dt>
              <dd>{staffId || "—"}</dd>
            </div>
            <div>
              <dt>Job title</dt>
              <dd>{role || "—"}</dd>
            </div>
          </dl>
          <div className="payslip-cols">
            <table>
              <thead>
                <tr>
                  <th>Earnings</th>
                  <th className="r">Amount</th>
                </tr>
              </thead>
              <tbody>
                {slip.earnings.map((l) => (
                  <tr key={l.label}>
                    <td>{l.label}</td>
                    <td className="r">{fmt(l.amount)}</td>
                  </tr>
                ))}
                <tr className="sum">
                  <td>Gross pay</td>
                  <td className="r">{fmt(slip.gross)}</td>
                </tr>
              </tbody>
            </table>
            <table>
              <thead>
                <tr>
                  <th>Deductions</th>
                  <th className="r">Amount</th>
                </tr>
              </thead>
              <tbody>
                {slip.deductions.map((l) => (
                  <tr key={l.label}>
                    <td>{l.label}</td>
                    <td className="r">{fmt(l.amount)}</td>
                  </tr>
                ))}
                <tr className="sum">
                  <td>Total deductions</td>
                  <td className="r">{fmt(slip.totalDeductions)}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="payslip-net">
            <span>Net pay</span>
            <strong>{fmt(slip.net)}</strong>
          </div>
          {slip.employerLines.length > 0 && (
            <p className="payslip-foot">
              Employer contributions (not deducted from pay): {slip.employerLines.map((l) => `${l.label} ${fmt(l.amount)}`).join(" · ")}
            </p>
          )}
          <p className="payslip-foot">Prepared with toolsepulse.co. Check against your payroll records.</p>
        </article>
        <div className="no-print mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              track("print", { content_type: "payslip" });
              window.print();
            }}
          >
            Print or save as PDF
          </button>
        </div>
      </div>
    </div>
  );
}
