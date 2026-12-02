"use client";

import { useRef, useState } from "react";
import { Skyline } from "@/components/ui/Decor";
import { Teddy } from "@/components/ui/Teddy";
import { Reveal } from "@/components/motion/Reveal";

type TabKey = "local" | "imported";

const TABS: { key: TabKey; label: string; sub: string }[] = [
  { key: "local", label: "In Dubai", sub: "meet in person" },
  { key: "imported", label: "Imported", sub: "order upon request" },
];

const STEPS: Record<TabKey, [string, string][]> = {
  local: [
    ["Explore our puppies", "Browse our website to view the available puppies. Each listing includes photos, breed details, age, and health information."],
    ["Choose your puppy", "Once you find a puppy you love, open their profile for more information or to enquire further. You can also reach out to us directly if you have any questions."],
    ["Meet before you choose", "Spend time bonding before making your decision."],
    ["Pick-up or delivery", "Pick up your puppy from us or have them delivered to your home within Dubai. Our delivery service is safe and reliable, ensuring your puppy arrives comfortably."],
  ],
  imported: [
    ["Reserve your puppy", "Browse our selection of available breeds and place a reservation for the teacup puppy that captures your heart. Our reservation-only model ensures that each puppy is specifically sourced to meet your preferences."],
    ["Personalized consultation", "Once your reservation is confirmed, we will work closely with you to finalize details and provide updates on your puppy's journey."],
    ["Import and arrival", "We manage all aspects of the import process, including health checks, travel arrangements, and necessary documentation. Your puppy will be carefully transported and will arrive ready to join your family."],
    ["Welcome home", "Upon arrival, we provide support to help your new puppy acclimate to their new environment. Our team is available for any additional assistance and to ensure a smooth transition into your home."],
  ],
};

// Step icon tints, taken from the reference's computed styles.
const STEP_TINTS = ["#fbe3b4", "#fde6de", "#e3f0fb", "#e6f2df"];
const ICON_PATHS: Record<TabKey, string[]> = {
  local: [
    "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14Zm5-2 5 5", // search
    "M12 20s-7-4.4-7-9.6A3.9 3.9 0 0 1 12 8a3.9 3.9 0 0 1 7 2.4C19 15.6 12 20 12 20Z", // heart
    "M8 9a2 2 0 1 0 0-.01M16 9a2 2 0 1 0 0-.01M5 14c2 4 12 4 14 0M9 4l-3 3M15 4l3 3", // meet
    "M3 7h11v9H3zM14 10h4l3 3v3h-7M7 19a2 2 0 1 0 0-.01M17 19a2 2 0 1 0 0-.01", // van
  ],
  imported: [
    "M6 4h12v16l-6-4-6 4z", // bookmark / reserve
    "M4 5h16v10H9l-5 4z", // chat
    "M2.5 13.5 21 7.5c.8-.3 1.4.7.7 1.2L9 16.5l-1.5 4-1.5-.5.5-4.5-4-2Z", // plane
    "M4 11 12 4l8 7v9H4zM12 17s-3-1.8-3-3.8A1.6 1.6 0 0 1 12 12a1.6 1.6 0 0 1 3 1.2c0 2-3 3.8-3 3.8Z", // home
  ],
};

/** Accessible tabs (roving focus with arrow keys) switching local vs imported. */
export function TwoWaysTabs({ heading }: { heading?: React.ReactNode }) {
  const [tab, setTab] = useState<TabKey>("local");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const next = (i + (e.key === "ArrowRight" ? 1 : -1) + TABS.length) % TABS.length;
    setTab(TABS[next].key);
    refs.current[next]?.focus();
  };

  return (
    <>
      <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,36rem)] md:gap-10">
      <div>{heading}</div>
      <div className="flex items-end gap-4">
      <div
        role="tablist"
        aria-label="Two ways home"
        className="relative grid flex-1 grid-cols-2 rounded-full border-[3px] border-cocoa bg-milk p-[0.4rem] shadow-[0_6px_0_-2px_rgb(42_23_14/0.2)] md:max-w-[32rem]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-[0.4rem] left-[0.4rem] w-[calc(50%-0.4rem)] rounded-full bg-[#a24a1a] transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{ transform: `translateX(${tab === "local" ? 0 : 100}%)` }}
        />
        {TABS.map((t, i) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`tab-${t.key}`}
              role="tab"
              type="button"
              aria-selected={active}
              aria-controls={`panel-${t.key}`}
              tabIndex={active ? 0 : -1}
              onClick={() => setTab(t.key)}
              onKeyDown={(e) => onKey(e, i)}
              className={`relative z-10 grid justify-items-center gap-[0.15rem] rounded-full px-1.5 py-[0.7rem] text-center transition-colors duration-300 md:px-4 md:py-3 ${
                active ? "text-milk" : "text-cocoa"
              }`}
            >
              <span className="block font-plush text-[clamp(1.25rem,2.2vw,1.6rem)] leading-none font-black">{t.label}</span>
              <span className="block text-[0.78rem] font-semibold whitespace-nowrap opacity-85 md:text-[0.85rem]">{t.sub}</span>
            </button>
          );
        })}
      </div>
      <Teddy pose="sitdown" className="hidden w-[clamp(6rem,17vw,8.5rem)] shrink-0 -mb-2 md:block" />
      </div>
      </div>

      {TABS.map((t) => (
        <div
          key={t.key}
          id={`panel-${t.key}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.key}`}
          hidden={tab !== t.key}
          tabIndex={0}
          className="mt-12 focus-visible:outline-none"
        >
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              {t.key === "local" ? (
                <>
                  <h3 className="font-plush text-4xl font-black md:text-5xl">Meet your puppy in person</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-cocoa-soft">
                    Step into our Downtown Dubai showroom and experience the joy of choosing your puppy face-to-face.
                    We source healthy, well-socialized puppies from trusted local breeders, ensuring they&apos;re
                    raised with care, proper nutrition, and veterinary checks.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="font-plush text-4xl font-black md:text-5xl">Order upon request</h3>
                  <p className="mt-4 max-w-xl text-lg leading-relaxed text-cocoa-soft">
                    Looking for a truly exceptional companion? Our Order Upon Request service gives you access to some
                    of the world&apos;s most sought-after teacup breeds — ethically sourced from the most reputable,
                    certified breeders across Europe, Korea, and beyond.
                  </p>
                  <p className="mt-3 max-w-xl font-hand text-lg leading-relaxed text-[#8e3f15]">
                    From Korean teacup poodles to rare Maltese, Pom, and Yorkie lines, we bring the world&apos;s finest
                    puppies to Dubai, just for you.
                  </p>
                </>
              )}
            </div>
            <div
              className={`card-ink relative h-56 overflow-hidden p-5 md:h-72 ${
                t.key === "local" ? "bg-[linear-gradient(#fff1d8,#fbe3b4)]" : "bg-[linear-gradient(#e3f0fb,#fff6e8)]"
              }`}
            >
              {t.key === "local" ? (
                <>
                  <p className="font-hand text-rust">Downtown Dubai</p>
                  <span aria-hidden="true" className="absolute top-8 right-16 size-16 rounded-full bg-honey" />
                  <Skyline className="absolute inset-x-4 bottom-0 h-44" stroke="#2a170e" />
                </>
              ) : (
                <svg viewBox="0 0 400 220" className="h-full w-full" aria-hidden="true">
                  <path d="M50 170C110 40 290 40 350 160" fill="none" stroke="#a24a1a" strokeWidth="3.5" strokeDasharray="2 9" strokeLinecap="round" />
                  <g transform="translate(200 52) rotate(-4)" fill="#fffdf8" stroke="#2a170e" strokeWidth="5" strokeLinejoin="round">
                    <path d="M-44 0h70c12 0 20 4 20 8s-8 8-20 8h-64l-10-16z" />
                    <path d="M-6 0-26-26h12L16 0M-6 16-26 40h12L16 16M-38 0l-10-14h8L-26 0" />
                  </g>
                  <text x="20" y="208" fontSize="17" fill="#5a3a28" style={{ fontFamily: "var(--font-hand)" }}>Europe · Korea</text>
                  <text x="335" y="208" fontSize="17" fill="#5a3a28" style={{ fontFamily: "var(--font-hand)" }}>Dubai</text>
                </svg>
              )}
            </div>
          </div>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS[t.key].map(([title, body], i) => (
              <Reveal as="li" delay={i * 0.08} key={title} className="card-ink p-6 transition-[translate,rotate,box-shadow] duration-[400ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:-rotate-[0.6deg] hover:shadow-[9px_12px_0_rgb(42_23_14/0.12)]">
                <span
                  aria-hidden="true"
                  className="grid size-16 place-items-center rounded-[46%_54%_52%_48%/55%_45%] text-[#a24a1a]"
                  style={{ background: STEP_TINTS[i] }}
                >
                  <svg viewBox="0 0 24 24" className="size-10" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d={ICON_PATHS[t.key][i]} />
                  </svg>
                </span>
                <p className="mt-[0.6rem] font-hand text-base text-[#8e3f15]">Step {i + 1}</p>
                <h4 className="font-plush text-[1.3rem] leading-tight font-bold">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      ))}
    </>
  );
}
