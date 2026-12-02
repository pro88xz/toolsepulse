import { notFound } from "next/navigation";
import type { Metadata } from "next";
import NigeriaSalaryView from "@/components/salary/NigeriaSalaryView";
import { nigeriaSimple } from "@/lib/tax/nigeria";
import { naira } from "@/lib/format";
import { NG_SALARIES, neighbours } from "@/lib/salaries";

export const dynamicParams = false;

export function generateStaticParams() {
  return NG_SALARIES.map((a) => ({ amount: String(a) }));
}

function parse(amount: string) {
  const n = Number(amount);
  return (NG_SALARIES as readonly number[]).includes(n) ? n : undefined;
}

export async function generateMetadata({ params }: { params: Promise<{ amount: string }> }): Promise<Metadata> {
  const gross = parse((await params).amount);
  if (!gross) return {};
  const { now } = nigeriaSimple(gross);
  const net = naira(now.netAnnual / 12);
  const title = `${naira(gross)} Salary After Tax in Nigeria (2026) — ${net} Take-Home`;
  const description = `On ${naira(gross)} a month you take home ${net} after 8% pension and ${naira(now.taxAnnual / 12)} PAYE under the Nigeria Tax Act 2025. Full breakdown, tax bands and 2025 comparison.`;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `/nigeria/salary/${gross}` },
    openGraph: { title, description, url: `/nigeria/salary/${gross}` },
  };
}

export default async function Page({ params }: { params: Promise<{ amount: string }> }) {
  const gross = parse((await params).amount);
  if (!gross) notFound();
  const { now } = nigeriaSimple(gross);
  const { prev, next } = neighbours(NG_SALARIES, gross);
  const link = (a: number) => ({ href: `/nigeria/salary/${a}`, label: `${naira(a)} a month` });

  return (
    <NigeriaSalaryView
      gross={gross}
      crumbs={[
        { href: "/nigeria", label: "Nigeria" },
        { href: "/nigeria/salary", label: "Salary after tax" },
        { href: `/nigeria/salary/${gross}`, label: naira(gross) },
      ]}
      kicker="Salary after tax · 2026 rules"
      title={`${naira(gross)} a month after tax in Nigeria`}
      lead={
        <>
          On a gross salary of {naira(gross)} a month ({naira(gross * 12)} a year) you take home{" "}
          <strong className="text-ink">{naira(now.netAnnual / 12)}</strong> a month after your 8% pension and PAYE under the
          Nigeria Tax Act 2025.
        </>
      }
      prev={prev ? link(prev) : undefined}
      next={next ? link(next) : undefined}
      all={{ href: "/nigeria/salary", label: "All Nigerian salaries" }}
    />
  );
}
