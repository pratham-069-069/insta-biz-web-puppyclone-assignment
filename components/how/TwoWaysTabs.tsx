"use client";

import { useRef, useState } from "react";
import { Skyline } from "@/components/ui/Decor";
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

const STEP_ICONS = ["🔍", "♥", "🐾", "🚚"];
const STEP_TINTS = ["bg-[#fbe3b4]", "bg-[#f8d6cf]", "bg-[#d7e6f2]", "bg-[#dcebd3]"];

/** Accessible tabs (roving focus with arrow keys) switching local vs imported. */
export function TwoWaysTabs() {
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
      <div
        role="tablist"
        aria-label="Two ways home"
        className="relative inline-grid grid-cols-2 rounded-full border-[3px] border-cocoa bg-milk p-1.5 shadow-[var(--shadow-card)]"
      >
        <span
          aria-hidden="true"
          className="absolute inset-y-1.5 left-1.5 w-[calc(50%-0.375rem)] rounded-full bg-rust transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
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
              className={`relative z-10 rounded-full px-6 py-2 text-center transition-colors duration-300 md:px-8 ${
                active ? "text-milk" : "text-cocoa"
              }`}
            >
              <span className="block font-plush text-lg font-black">{t.label}</span>
              <span className="block text-xs opacity-80">{t.sub}</span>
            </button>
          );
        })}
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
                  <p className="mt-3 max-w-xl text-lg leading-relaxed text-cocoa-soft">
                    From Korean teacup poodles to rare Maltese, Pom, and Yorkie lines, we bring the world&apos;s finest
                    puppies to Dubai, just for you.
                  </p>
                </>
              )}
            </div>
            <div className="card-ink relative h-56 overflow-hidden bg-[linear-gradient(#fff1d8,#fbe3b4)] p-5 md:h-64">
              {t.key === "local" ? (
                <>
                  <p className="font-hand text-rust">Downtown Dubai</p>
                  <span aria-hidden="true" className="absolute top-8 right-16 size-16 rounded-full bg-honey" />
                  <Skyline className="absolute inset-x-4 bottom-0 h-44" stroke="#2a170e" />
                </>
              ) : (
                <svg viewBox="0 0 400 200" className="h-full w-full" aria-hidden="true">
                  <text x="10" y="30" fontSize="16" fill="#a3491c" className="font-hand">Europe · Korea</text>
                  <path d="M40 160C120 30 280 30 360 150" fill="none" stroke="#a3491c" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
                  <circle cx="40" cy="160" r="7" fill="#a3491c" />
                  <circle cx="360" cy="150" r="7" fill="#a3491c" />
                  <text x="335" y="185" fontSize="16" fill="#2a170e" className="font-hand">Dubai</text>
                </svg>
              )}
            </div>
          </div>

          <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS[t.key].map(([title, body], i) => (
              <Reveal as="li" delay={i * 0.08} key={title} className="card-ink p-6 transition-[translate,rotate,box-shadow] duration-[400ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:-rotate-[0.6deg] hover:shadow-[9px_12px_0_rgb(42_23_14/0.12)]">
                <span aria-hidden="true" className={`grid size-12 place-items-center rounded-full text-xl ${STEP_TINTS[i]}`}>
                  {STEP_ICONS[i]}
                </span>
                <p className="mt-4 font-hand text-sm text-rust">Step {i + 1}</p>
                <h4 className="font-plush text-xl font-black">{title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-cocoa-soft">{body}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      ))}
    </>
  );
}
