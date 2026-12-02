import Image from "next/image";
import Link from "next/link";
import { useId } from "react";
import { PawIcon, SparkleIcon } from "./Icons";

/** Row of scallops, like a blanket or awning hem. */
export function Scallops({
  fill = "#fffdf8",
  className,
  stitched = true,
  height = 40,
  stroke = "#2a170e",
}: {
  fill?: string;
  className?: string;
  stitched?: boolean;
  height?: number;
  stroke?: string;
}) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} width="100%" height={height} preserveAspectRatio="none" aria-hidden="true">
      <defs>
        <pattern id={`sc-${id}`} width="76" height="40" patternUnits="userSpaceOnUse">
          <path d="M0 40V27A38 25 0 0 1 76 27V40Z" fill={fill} />
          <path d="M0 27A38 25 0 0 1 76 27" fill="none" stroke={stroke} strokeWidth="3" />
          {stitched && (
            <path
              d="M11 33A27 19 0 0 1 65 33"
              fill="none"
              stroke="#2a170e"
              strokeWidth="1.6"
              strokeDasharray="3.5 5.5"
              strokeLinecap="round"
              opacity=".42"
            />
          )}
        </pattern>
      </defs>
      <rect width="100%" height="40" fill={`url(#sc-${id})`} />
    </svg>
  );
}

export function Logo({ dark = false, withName = true }: { dark?: boolean; withName?: boolean }) {
  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="TeddyPups U.A.E. home">
      <Image
        src="/brand/logo.png"
        alt=""
        width={48}
        height={48}
        className="size-10 rounded-full transition-[rotate] duration-[600ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-rotate-[8deg] md:size-12"
        priority
      />
      {withName && (
        <span className={`font-plush text-xl font-bold md:text-2xl ${dark ? "text-milk" : "text-cocoa"}`}>
          TeddyPups
        </span>
      )}
    </Link>
  );
}

/** Hand-written kicker line used above headings. */
export function Kicker({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <p className={`font-hand text-lg text-rust ${className}`}>{children}</p>;
}

export function NumberBadge({ n, className = "" }: { n: number; className?: string }) {
  return (
    <span
      className={`grid size-8 shrink-0 place-items-center rounded-full border-2 border-cocoa font-plush text-base font-bold ${className}`}
    >
      {n}
    </span>
  );
}

/** Scattered paw prints for backgrounds. Positions are fixed so SSR matches. */
export function PawTrail({ className = "", count = 6 }: { className?: string; count?: number }) {
  const pts = [
    [8, 10, -20], [22, 30, 10], [12, 52, -15], [28, 70, 20], [16, 88, -10], [34, 96, 15],
  ].slice(0, count);
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {pts.map(([x, y, r], i) => (
        <PawIcon
          key={i}
          className="absolute size-4 text-caramel/50"
          style={{ left: `${x}%`, top: `${y}%`, transform: `rotate(${r}deg)` }}
        />
      ))}
    </div>
  );
}

export function Sparkles({ className = "" }: { className?: string }) {
  const pts = [
    [6, 20, 14], [24, 70, 10], [48, 12, 12], [70, 40, 9], [88, 18, 13], [92, 76, 10], [40, 88, 8],
  ];
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 ${className}`}>
      {pts.map(([x, y, s], i) => (
        <SparkleIcon
          key={i}
          className="tp-twinkle absolute text-moon/70"
          style={{ left: `${x}%`, top: `${y}%`, width: s, height: s, animationDelay: `${(i * 0.55) % 3}s` }}
        />
      ))}
    </div>
  );
}

/** Curvy dark band that leads into the footer. */
export function FooterWave({ from = "#fffdf8" }: { from?: string }) {
  return (
    <div aria-hidden="true" style={{ background: from }}>
      <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="block h-10 w-full md:h-16">
        <path
          d="M0 40C180 10 340 6 520 22s340 38 520 26 280-36 400-30V70H0Z"
          fill="#24130b"
        />
      </svg>
    </div>
  );
}

/** Simple city skyline sketch (Downtown Dubai), stroked. */
export function Skyline({ className = "", stroke = "#b48a5e" }: { className?: string; stroke?: string }) {
  return (
    <svg viewBox="0 0 520 200" className={className} fill="none" stroke={stroke} strokeWidth="4" aria-hidden="true">
      <path d="M0 196h520" />
      <path d="M30 196v-70h30v70M80 196v-44h26v44" />
      <path d="M140 196V60l12-40 12 40v136" />
      <path d="M180 196v-90l36 18v72M240 196v-62h34v62M300 196v-110h30v110M350 196v-50h40v50M410 196v-80h24v80M450 196v-40h40v40" />
    </svg>
  );
}
