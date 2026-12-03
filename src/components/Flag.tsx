import Image from "next/image";

export const COUNTRY_NAMES = {
  ng: "Nigeria",
  gh: "Ghana",
  ke: "Kenya",
  sl: "Sierra Leone",
  lr: "Liberia",
  gm: "The Gambia",
} as const;

export type FlagCode = keyof typeof COUNTRY_NAMES;

/**
 * A country flag (SVG from flag-icons, MIT). Decorative: always place the country name or an aria-label next to it.
 * Image flags rather than emoji, because Windows shows flag emoji as two letters.
 */
export default function Flag({ code, size = 22, className = "" }: { code: FlagCode; size?: number; className?: string }) {
  return (
    <Image
      src={`/flags/${code}.svg`}
      width={size}
      height={Math.round(size * 0.75)}
      alt=""
      aria-hidden="true"
      unoptimized
      className={`flag ${className}`}
    />
  );
}
