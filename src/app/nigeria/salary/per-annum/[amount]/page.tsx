import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NigeriaSalaryView from "@/components/salary/NigeriaSalaryView";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { naira } from "@/lib/format";
import { NG_ANNUAL_SALARIES, inList, neighbours } from "@/lib/salaries";

export const dynamicParams = false;

export function generateStaticParams() {
  return NG_ANNUAL_SALARIES.map((a) => ({ amount: String(a) }));
}

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const annual = inList(NG_ANNUAL_SALARIES, (await params).amount);
  if (!annual) return {};
  const { now } = nigeriaSimple(annual / 12);
  const title = `${naira(annual)} Per Annum After Tax in Nigeria (2026) — ${naira(now.netAnnual / 12)} a Month`;
  const description = `A ${naira(annual)} yearly salary leaves ${naira(now.netAnnual)} a year (${naira(now.netAnnual / 12)} a month) after 8% pension and PAYE under the Nigeria Tax Act 2025. Full breakdown and tax bands.`;
  const url = `/nigeria/salary/per-annum/${annual}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { title, description, url } };
}

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const annual = inList(NG_ANNUAL_SALARIES, (await params).amount);
  if (!annual) notFound();
  const { now } = nigeriaSimple(annual / 12);
  const { prev, next } = neighbours(NG_ANNUAL_SALARIES, annual);
  const link = (a: number) => ({ href: `/nigeria/salary/per-annum/${a}`, label: `${naira(a)} a year` });

  return (
    <NigeriaSalaryView
      gross={annual / 12}
      crumbs={[
        { href: "/nigeria", label: "Nigeria" },
        { href: "/nigeria/salary/per-annum", label: "Per annum" },
        { href: `/nigeria/salary/per-annum/${annual}`, label: naira(annual) },
      ]}
      kicker="Per annum salary after tax · 2026 rules"
      title={`${naira(annual)} per annum after tax in Nigeria`}
      lead={
        <>
          A gross salary of {naira(annual)} a year is {naira(annual / 12)} a month. After 8% pension and PAYE under the Nigeria
          Tax Act 2025 you take home <strong className="text-ink">{naira(now.netAnnual)}</strong> a year, or{" "}
          <strong className="text-ink">{naira(now.netAnnual / 12)}</strong> a month.
        </>
      }
      prev={prev ? link(prev) : undefined}
      next={next ? link(next) : undefined}
      all={{ href: "/nigeria/salary/per-annum", label: "All per annum salaries" }}
    />
  );
}
