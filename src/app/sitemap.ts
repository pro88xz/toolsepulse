import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { GH_SALARIES, GM_SALARIES, KE_SALARIES, NG_ANNUAL_SALARIES, NG_SALARIES, SL_SALARIES } from "@/lib/salaries";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.rulesCheckedISO);
  const page = (path: string, priority: number): MetadataRoute.Sitemap[number] => ({
    url: `${site.url}${path}`,
    lastModified,
    changeFrequency: "monthly",
    priority,
  });

  return [
    page("", 1),

    page("/nigeria", 0.9),
    page("/nigeria/paye-calculator", 1),
    page("/nigeria/freelancer-tax-calculator", 0.9),
    page("/nigeria/net-to-gross-calculator", 0.9),
    page("/nigeria/payslip-generator", 0.8),
    page("/nigeria/pension-calculator", 0.8),
    page("/nigeria/vat-calculator", 0.7),
    page("/nigeria/salary", 0.8),
    page("/nigeria/salary/per-annum", 0.8),
    page("/nigeria/guides/tax-act-2025-what-changed", 0.8),
    page("/nigeria/guides/file-2026-tax-return", 0.8),
    page("/nigeria/guides/freelancer-remote-worker-tax", 0.8),
    ...NG_SALARIES.map((a) => page(`/nigeria/salary/${a}`, 0.6)),
    ...NG_ANNUAL_SALARIES.map((a) => page(`/nigeria/salary/per-annum/${a}`, 0.6)),

    page("/ghana", 0.9),
    page("/ghana/paye-calculator", 1),
    page("/ghana/net-to-gross-calculator", 0.9),
    page("/ghana/bonus-overtime-tax-calculator", 0.8),
    page("/ghana/ssnit-calculator", 0.8),
    page("/ghana/payslip-generator", 0.8),
    page("/ghana/vat-calculator", 0.7),
    page("/ghana/salary", 0.8),
    page("/ghana/guides/paye-changes-september-2026", 0.8),
    page("/ghana/guides/vat-changes-2026", 0.8),
    ...GH_SALARIES.map((a) => page(`/ghana/salary/${a}`, 0.6)),

    page("/sierra-leone", 0.9),
    page("/sierra-leone/paye-calculator", 1),
    page("/sierra-leone/net-to-gross-calculator", 0.8),
    page("/sierra-leone/salary", 0.8),
    page("/sierra-leone/guides/paye-and-nassit-explained", 0.8),
    ...SL_SALARIES.map((a) => page(`/sierra-leone/salary/${a}`, 0.6)),

    page("/liberia", 0.8),
    page("/liberia/income-tax-calculator", 0.9),

    page("/kenya", 0.9),
    page("/kenya/paye-calculator", 1),
    page("/kenya/net-to-gross-calculator", 0.9),
    page("/kenya/salary", 0.8),
    page("/kenya/guides/payslip-deductions-explained", 0.8),
    ...KE_SALARIES.map((a) => page(`/kenya/salary/${a}`, 0.6)),

    page("/gambia", 0.8),
    page("/gambia/paye-calculator", 0.9),
    page("/gambia/salary", 0.7),
    page("/gambia/guides/paye-explained", 0.7),
    ...GM_SALARIES.map((a) => page(`/gambia/salary/${a}`, 0.6)),

    page("/methodology", 0.5),
    page("/about", 0.3),
    page("/contact", 0.3),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
