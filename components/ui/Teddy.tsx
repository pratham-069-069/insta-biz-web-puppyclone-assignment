/**
 * Teddy, the TeddyPups mascot: a fluffy cream teddy poodle with cocoa outlines.
 * Plain SVG with named groups ([data-part]) so CSS can animate the tail wag,
 * leg walk cycle, head bob and blink. Poses: peek (head over a ledge),
 * sit (full body, standing), basket (sitting in a basket).
 */
type Pose = "peek" | "sit" | "sitdown" | "basket";

const INK = "#2a170e";
const FUR = "#f3c47a";
const FUR_LIGHT = "#fbdca6";
const FUR_DARK = "#dc9d4c";
const BLUSH = "#f5a49c";

/** Ring of fluffy curls (outlined circles) around a centre: reads as poodle fur. */
function Fluff({ cx, cy, rx, ry, n, r, fill = FUR }: { cx: number; cy: number; rx: number; ry: number; n: number; r: number; fill?: string }) {
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry] as const;
  });
  return (
    <>
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r} fill={fill} stroke={INK} strokeWidth="4.5" />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={`f${i}`} cx={x.toFixed(1)} cy={y.toFixed(1)} r={r - 2.5} fill={fill} />
      ))}
      <ellipse cx={cx} cy={cy} rx={rx + 1} ry={ry + 1} fill={fill} />
    </>
  );
}

function Head({ cx, cy, s = 1, hug = false }: { cx: number; cy: number; s?: number; hug?: boolean }) {
  // hug: ears tucked close against the face (round head silhouette for the peek).
  const ex = hug ? 38 : 50;
  const ey = hug ? 22 : 18;
  return (
    <g data-part="head" transform={`translate(${cx} ${cy}) scale(${s})`}>
      {/* ears: long floppy curls */}
      <g data-part="ear-l">
        <ellipse cx={-ex} cy={ey} rx={hug ? 15 : 20} ry={hug ? 26 : 32} fill={FUR_DARK} stroke={INK} strokeWidth="4.5" />
        <path d="M-58 4q6 6 0 12m6 6q6 6 0 12" stroke={INK} strokeWidth="2.4" fill="none" opacity=".35" strokeLinecap="round" />
      </g>
      <g data-part="ear-r">
        <ellipse cx={ex} cy={ey} rx={hug ? 15 : 20} ry={hug ? 26 : 32} fill={FUR_DARK} stroke={INK} strokeWidth="4.5" />
        <path d="M58 4q-6 6 0 12m-6 6q-6 6 0 12" stroke={INK} strokeWidth="2.4" fill="none" opacity=".35" strokeLinecap="round" />
      </g>
      {/* fluffy head */}
      <Fluff cx={0} cy={-4} rx={40} ry={36} n={13} r={15} />
      {/* top knot */}
      <Fluff cx={0} cy={-50} rx={13} ry={7} n={6} r={9} />
      <ellipse cx="0" cy="-40" rx="22" ry="8" fill={FUR} />
      {/* face */}
      <ellipse cx="0" cy="18" rx="25" ry="18" fill={FUR_LIGHT} />
      <g data-part="eyes">
        <ellipse cx="-19" cy="0" rx="7" ry="8.5" fill={INK} />
        <ellipse cx="19" cy="0" rx="7" ry="8.5" fill={INK} />
        <circle cx="-16.5" cy="-3" r="2.6" fill="#fff" />
        <circle cx="21.5" cy="-3" r="2.6" fill="#fff" />
      </g>
      <g data-part="eyes-happy" opacity="0">
        <path d="M-27 2q8-10 16 0M11 2q8-10 16 0" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      </g>
      <ellipse cx="-33" cy="14" rx="8" ry="5" fill={BLUSH} opacity=".85" />
      <ellipse cx="33" cy="14" rx="8" ry="5" fill={BLUSH} opacity=".85" />
      <path d="M-6 10h12q0 6-6 8-6-2-6-8Z" fill={INK} stroke={INK} strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M0 18v4m0 0c-2 5-8 5-10 1m10-1c2 5 8 5 10 1" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path data-part="tongue" d="M-4 25q4 7 8 0" fill="#e9747a" stroke={INK} strokeWidth="2" />
    </g>
  );
}

function Leg({ x, y, part }: { x: number; y: number; part: string }) {
  return (
    <g data-part={part}>
      <path d={`M${x - 10} ${y}v30q0 8 10 8t10-8v-30`} fill={FUR} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
      <ellipse cx={x} cy={y + 34} rx="12.5" ry="8" fill={FUR_LIGHT} stroke={INK} strokeWidth="4.5" />
      <path d={`M${x - 4} ${y + 30}v6M${x + 4} ${y + 30}v6`} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </g>
  );
}

export function Teddy({
  pose = "sit",
  className,
  label,
  empty = false,
}: {
  pose?: Pose;
  className?: string;
  label?: string;
  /** basket pose only: draw the basket without Teddy in it. */
  empty?: boolean;
}) {
  const a11y = label ? { role: "img" as const, "aria-label": label } : { "aria-hidden": true as const };
  const cls = `teddy teddy--${pose} ${className ?? ""}`;

  if (pose === "peek") {
    return (
      <svg viewBox="0 0 200 170" overflow="visible" className={cls} {...a11y}>
        <Head cx={100} cy={90} s={1.25} hug />
        {/* both paws resting on the blanket rim */}
        <g data-part="paws">
          <ellipse cx="72" cy="158" rx="19" ry="12" fill={FUR_LIGHT} stroke={INK} strokeWidth="5" />
          <ellipse cx="128" cy="158" rx="19" ry="12" fill={FUR_LIGHT} stroke={INK} strokeWidth="5" />
          <path d="M66 152v9M74 152v9M122 152v9M130 152v9" stroke={INK} strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (pose === "basket") {
    return (
      <svg viewBox="0 0 240 230" className={cls} {...a11y}>
        <ellipse cx="120" cy="150" rx="104" ry="18" fill="#7a4a24" stroke={INK} strokeWidth="5" />
        {!empty && (
          <g data-part="snug">
            <Head cx={120} cy={92} s={1.2} />
          </g>
        )}
        <path d="M18 152h204l-20 70H38Z" fill="#d9a35e" stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <path d="M30 175h180M38 199h164M70 154l6 66M120 154v66M170 154l-6 66" stroke="#a8743a" strokeWidth="3" />
        <ellipse cx="120" cy="152" rx="104" ry="12" fill="none" stroke={INK} strokeWidth="5" />
        {!empty && (
          <g data-part="paws">
            <ellipse cx="92" cy="152" rx="17" ry="11" fill={FUR_LIGHT} stroke={INK} strokeWidth="4.5" />
            <ellipse cx="148" cy="152" rx="17" ry="11" fill={FUR_LIGHT} stroke={INK} strokeWidth="4.5" />
            <path d="M86 148v7M95 148v7M142 148v7M151 148v7" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
          </g>
        )}
      </svg>
    );
  }

  if (pose === "sitdown") {
    return (
      <svg viewBox="0 0 240 230" className={cls} {...a11y}>
        <ellipse data-part="shadow" cx="122" cy="200" rx="70" ry="7" fill={INK} opacity=".16" />
        <g data-part="body-wrap">
          <g data-part="tail">
            <path d="M70 186c-22 4-30-8-26-20" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
            <Fluff cx={44} cy={160} rx={6} ry={6} n={6} r={9} />
          </g>
          {/* far front leg */}
          <path d="M150 150v38q0 8 9 8t9-8v-38" fill={FUR} stroke={INK} strokeWidth="4.5" opacity=".92" />
          {/* body leaning back + haunch */}
          <Fluff cx={118} cy={150} rx={34} ry={34} n={12} r={14} />
          <Fluff cx={96} cy={176} rx={22} ry={14} n={9} r={12} />
          <ellipse cx="80" cy="194" rx="20" ry="8" fill={FUR_LIGHT} stroke={INK} strokeWidth="4.5" />
          {/* near front leg */}
          <path d="M132 152v38q0 8 10 8t10-8v-38" fill={FUR} stroke={INK} strokeWidth="4.5" strokeLinejoin="round" />
          <ellipse cx="142" cy="194" rx="13" ry="7.5" fill={FUR_LIGHT} stroke={INK} strokeWidth="4.5" />
          <path d="M138 190v6M146 190v6" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
          {/* collar */}
          <path d="M116 112q20 14 44 4" stroke="#a3491c" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M136 122l4 10 6-9z" fill="#ffd98a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
          <Head cx={140} cy={70} s={0.95} />
        </g>
      </svg>
    );
  }

  // Standing, side-on, facing right.
  return (
    <svg viewBox="0 0 240 230" className={cls} {...a11y}>
      <ellipse data-part="shadow" cx="134" cy="200" rx="66" ry="7" fill={INK} opacity=".16" />
      <g data-part="body-wrap">
        {/* far legs (behind body) */}
        <g opacity=".92">
          <Leg x={86} y={150} part="leg-b2" />
          <Leg x={158} y={150} part="leg-f2" />
        </g>
        {/* tail */}
        <g data-part="tail">
          <path d="M66 132c-14-6-20-20-18-32" stroke={INK} strokeWidth="5" fill="none" strokeLinecap="round" />
          <Fluff cx={46} cy={90} rx={6} ry={6} n={6} r={9} />
        </g>
        {/* body */}
        <Fluff cx={122} cy={140} rx={50} ry={28} n={14} r={14} />
        <path d="M96 150q26 10 56 0" stroke={FUR_DARK} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7" />
        {/* near legs */}
        <Leg x={100} y={156} part="leg-b1" />
        <Leg x={168} y={156} part="leg-f1" />
        {/* collar */}
        <path d="M150 112q14 12 34 6" stroke="#a3491c" strokeWidth="9" fill="none" strokeLinecap="round" />
        <path d="M166 120l4 10 6-9z" fill="#ffd98a" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <Head cx={168} cy={70} s={0.95} />
      </g>
    </svg>
  );
}
