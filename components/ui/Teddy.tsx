/**
 * Teddy, the TeddyPups mascot. Drawn as plain SVG so phase 2 can animate the
 * groups (head, tail, ears) with motion. Poses: peek (head over a ledge),
 * sit (full body), basket (sitting in a basket).
 */
type Pose = "peek" | "sit" | "basket";

const INK = "#2a170e";
const FUR = "#f2bd67";
const FUR_DARK = "#d9973f";
const BLUSH = "#f6a7a1";

function Head({ cx = 100, cy = 92 }: { cx?: number; cy?: number }) {
  // Curly head: a ring of bumps around a round face.
  const bumps = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2;
    return { x: cx + Math.cos(a) * 52, y: cy + Math.sin(a) * 48 };
  });
  return (
    <g data-part="head">
      {bumps.map((b, i) => (
        <circle key={i} cx={b.x.toFixed(1)} cy={b.y.toFixed(1)} r="17" fill={FUR} stroke={INK} strokeWidth="5" />
      ))}
      <ellipse cx={cx} cy={cy} rx="56" ry="52" fill={FUR} />
      {/* top knot */}
      <circle cx={cx} cy={cy - 62} r="16" fill={FUR} stroke={INK} strokeWidth="5" />
      <circle cx={cx - 13} cy={cy - 56} r="11" fill={FUR} stroke={INK} strokeWidth="5" />
      <circle cx={cx + 13} cy={cy - 56} r="11" fill={FUR} stroke={INK} strokeWidth="5" />
      <ellipse cx={cx} cy={cy - 50} rx="24" ry="10" fill={FUR} />
      {/* muzzle */}
      <ellipse cx={cx} cy={cy + 20} rx="24" ry="17" fill="#fbe2b6" />
      {/* eyes */}
      <g data-part="eyes">
        <circle cx={cx - 22} cy={cy - 4} r="9" fill={INK} />
        <circle cx={cx + 22} cy={cy - 4} r="9" fill={INK} />
        <circle cx={cx - 19} cy={cy - 7} r="3" fill="#fff" />
        <circle cx={cx + 25} cy={cy - 7} r="3" fill="#fff" />
      </g>
      <ellipse cx={cx - 38} cy={cy + 14} rx="9" ry="6" fill={BLUSH} opacity=".8" />
      <ellipse cx={cx + 38} cy={cy + 14} rx="9" ry="6" fill={BLUSH} opacity=".8" />
      <path d={`M${cx - 7} ${cy + 11}h14l-7 7z`} fill={INK} strokeLinejoin="round" stroke={INK} strokeWidth="3" />
      <path d={`M${cx} ${cy + 18}v6m0 0c-3 5-9 5-11 1m11-1c3 5 9 5 11 1`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
    </g>
  );
}

export function Teddy({
  pose = "sit",
  className,
  label,
}: {
  pose?: Pose;
  className?: string;
  label?: string;
}) {
  const a11y = label ? { role: "img", "aria-label": label } : { "aria-hidden": true };

  if (pose === "peek") {
    return (
      <svg viewBox="0 0 200 190" className={className} {...a11y}>
        <Head cx={100} cy={100} />
        <g data-part="paws">
          <ellipse cx="62" cy="172" rx="22" ry="17" fill={FUR} stroke={INK} strokeWidth="5" />
          <ellipse cx="138" cy="172" rx="22" ry="17" fill={FUR} stroke={INK} strokeWidth="5" />
          <path d="M55 165v10M64 165v10M131 165v10M140 165v10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (pose === "basket") {
    return (
      <svg viewBox="0 0 240 230" className={className} {...a11y}>
        <g transform="translate(20 0)">
          <Head cx={100} cy={92} />
        </g>
        <ellipse cx="120" cy="150" rx="104" ry="18" fill="#7a4a24" stroke={INK} strokeWidth="5" />
        <path d="M18 152h204l-20 70H38Z" fill="#d9a35e" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M30 175h180M38 199h164M70 154l6 66M120 154v66M170 154l-6 66" stroke="#a8743a" strokeWidth="3" />
        <ellipse cx="120" cy="152" rx="104" ry="12" fill="none" stroke={INK} strokeWidth="5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 230 230" className={className} {...a11y}>
      <ellipse cx="118" cy="222" rx="70" ry="6" fill={INK} opacity=".12" />
      {/* tail */}
      <g data-part="tail">
        <path d="M168 168c18-6 22-24 22-34" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="194" cy="124" r="16" fill={FUR} stroke={INK} strokeWidth="5" />
      </g>
      {/* body */}
      <path d="M62 150c0-30 22-44 56-44s58 16 58 48c0 30-22 56-58 56s-56-26-56-60Z" fill={FUR} stroke={INK} strokeWidth="5" />
      <path d="M86 186v26h20v-26M130 186v26h20v-26" fill={FUR} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M92 204v8M100 204v8M136 204v8M144 204v8" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d="M150 140c10 10 14 22 12 34" stroke={FUR_DARK} strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* collar */}
      <path d="M68 134c26 14 60 14 86 0" stroke="#a3491c" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M111 142l6 10 6-10z" fill="#ffd98a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <g transform="translate(-10 -12) scale(.92)">
        <Head cx={125} cy={95} />
      </g>
    </svg>
  );
}
