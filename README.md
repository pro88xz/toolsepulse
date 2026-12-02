# ToolsePulse

Salary, PAYE and VAT calculators for Nigeria and Ghana under the 2026 rules — https://toolsepulse.co

## Structure

- `src/lib/tax/` — the tax engine (pure TypeScript, no React). `nigeria.ts` (Nigeria Tax Act 2025, plus the 2025 PITA rules for comparison), `ghana.ts` (Act 1178 bands from 1 Sept 2026 and the Jan–Aug 2026 bands, SSNIT), `vat.ts`.
- `src/lib/site.ts` — site config, the "rules checked" date and every cited source.
- `src/lib/salaries.ts` — the salary amounts that get their own "salary after tax" page.
- `src/components/` — calculators (client components) and shared UI.
- `src/app/` — pages. Everything is statically generated.

## Commands

```bash
npm run dev     # local dev server
npm test        # tax engine tests (node --test)
npm run lint
npm run build
```

## When a rate changes

1. Update the bands or rates in `src/lib/tax/`.
2. Add or update a test in `src/lib/tax/tax.test.ts` with a worked example from the source.
3. Update `rulesChecked` / `rulesCheckedISO` and the sources in `src/lib/site.ts`.
4. Check the guides under `src/app/*/guides/` for figures quoted in prose.
