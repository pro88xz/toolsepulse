import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { GH_SALARIES, NG_SALARIES } from "@/lib/salaries";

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
    page("/nigeria/salary", 0.8),
    page("/nigeria/vat-calculator", 0.7),
    page("/nigeria/guides/tax-act-2025-what-changed", 0.8),
    page("/nigeria/guides/file-2026-tax-return", 0.8),
    ...NG_SALARIES.map((a) => page(`/nigeria/salary/${a}`, 0.6)),
    page("/ghana", 0.9),
    page("/ghana/paye-calculator", 1),
    page("/ghana/salary", 0.8),
    page("/ghana/vat-calculator", 0.7),
    page("/ghana/guides/paye-changes-september-2026", 0.8),
    page("/ghana/guides/vat-changes-2026", 0.8),
    ...GH_SALARIES.map((a) => page(`/ghana/salary/${a}`, 0.6)),
    page("/methodology", 0.5),
    page("/about", 0.3),
    page("/contact", 0.3),
    page("/privacy", 0.2),
    page("/terms", 0.2),
  ];
}
