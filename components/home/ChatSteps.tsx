"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { breedOptions, showroom } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";
import { Teddy } from "@/components/ui/Teddy";

const STEPS = [
  {
    title: "Choose your breed",
    body: "Select your preferred breed or tell us what you're looking for. We'll guide you based on availability and your lifestyle.",
  },
  {
    title: "Get photos & details",
    body: "Our team will share real photos, health details, and all necessary information directly on WhatsApp.",
  },
  {
    title: "Secure & safe delivery",
    body: "Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free.",
  },
];

/** How many chat messages are visible once each step is active. */
const MESSAGES_FOR_STEP = [2, 4, 5];
const TOTAL = 5;

export function ChatSteps() {
  const reduced = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [desktop, setDesktop] = useState(false);
  const [active, setActive] = useState(0);
  const [shown, setShown] = useState(0);
  const [mounted, setMounted] = useState(false);
  const phoneInView = useInView(phoneRef, { amount: 0.4, once: true });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Desktop: scroll progress through the steps column picks the active step.
  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start 60%", "end 70%"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    if (!desktop || reduced) return;
    const step = v < 0.02 ? -1 : Math.min(2, Math.floor(v * 3));
    setActive(Math.max(0, step));
    setShown(step < 0 ? 1 : MESSAGES_FOR_STEP[step]);
  });

  // Mobile (or no pin): play the whole conversation once the phone is visible.
  useEffect(() => {
    if (desktop || reduced || !phoneInView) return;
    let n = 0;
    const id = window.setInterval(() => {
      n += 1;
      setShown(n);
      if (n >= TOTAL) window.clearInterval(id);
    }, 650);
    return () => window.clearInterval(id);
  }, [desktop, reduced, phoneInView]);

  const visible = mounted && reduced ? TOTAL : shown;

  return (
    <div ref={wrap} className="relative mt-10 grid gap-14 lg:grid-cols-2 lg:gap-20">
      {/* mascot stop for this scene (outside the sticky phone so it can be measured) */}
      <span data-pup-stop data-say="ooh, photos!" aria-hidden="true" className="pointer-events-none absolute top-1/3 left-[46%] h-px w-px" />
      <ol className="space-y-10 lg:space-y-0">
        {STEPS.map((s, i) => {
          const on = !desktop || reduced || active === i;
          return (
            <li
              key={s.title}
              className={`flex gap-5 transition-opacity duration-500 lg:min-h-[62vh] lg:items-center ${on ? "opacity-100" : "opacity-40"}`}
            >
              <span
                className={`grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-cocoa font-plush text-xl font-black transition-colors duration-500 ${
                  on ? "scale-110 bg-rust text-milk" : "bg-milk text-cocoa"
                }`}
              >
                {i + 1}
              </span>
              <div>
                <h3 className="font-plush text-2xl font-black md:text-3xl">{s.title}</h3>
                <p className="mt-2 max-w-md leading-relaxed text-cocoa-soft">{s.body}</p>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative">
        <div ref={phoneRef} className="relative mx-auto w-full max-w-sm lg:sticky lg:top-[14vh] lg:mr-0">
          <div data-pup-stop="skip" className="absolute bottom-4 -left-32 hidden w-32 lg:block">
            <Teddy pose="sit" />
          </div>
          <Phone visible={visible} typing={!reduced && visible < TOTAL && visible > 0} />
        </div>
      </div>
    </div>
  );
}

function Phone({ visible, typing }: { visible: number; typing: boolean }) {
  const msgs = [
    <Bubble key="hi" me>
      Hi TeddyPups! I&apos;d love to know more about your puppies.
    </Bubble>,
    <Bubble key="breed">
      Select your preferred breed or tell us what you&apos;re looking for. We&apos;ll guide you based on availability and
      your lifestyle.
      <span className="mt-2 flex flex-wrap gap-1.5">
        {breedOptions.map((b) => (
          <Link
            key={b.slug}
            href={`/puppies?breed=${b.slug}`}
            className="rounded-full border-2 border-cocoa bg-butter px-2.5 py-0.5 text-xs font-semibold hover:bg-honey"
          >
            {b.label}
          </Link>
        ))}
      </span>
    </Bubble>,
    <div key="photos" className="w-[78%] rounded-2xl rounded-tl-sm border-2 border-cocoa/15 bg-white p-1.5">
      <div className="grid grid-cols-2 gap-1.5">
        {showroom.map((s, i) => (
          <div key={s.src} className="relative aspect-square overflow-hidden rounded-xl">
            <Image src={s.src} alt={s.alt} fill sizes="120px" className="object-cover" />
            {i === 3 && (
              <span className="absolute inset-0 grid place-items-center bg-cocoa/30 text-xl text-white" aria-label="video">
                ▶
              </span>
            )}
          </div>
        ))}
      </div>
    </div>,
    <Bubble key="details">
      Our team will share real photos, health details, and all necessary information directly on WhatsApp.
    </Bubble>,
    <Bubble key="delivery">
      Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free. 🐾
    </Bubble>,
  ];

  return (
    <div className="relative rotate-2 rounded-[2.6rem] border-[3px] border-cocoa bg-cocoa p-3 shadow-[12px_14px_0_0_rgb(42_23_14/0.18)]">
      <div className="overflow-hidden rounded-[2rem] bg-milk">
        <div className="flex items-center gap-3 border-b-2 border-cocoa/10 bg-milk px-4 py-3">
          <Image src="/brand/logo.png" alt="" width={40} height={40} className="size-10 rounded-full" />
          <div>
            <p className="leading-tight font-semibold">TeddyPups U.A.E.</p>
            <p className="text-xs text-cocoa-soft">{typing ? "typing…" : "online"}</p>
          </div>
        </div>
        <div
          className="tp-chatbg flex h-[30rem] flex-col justify-end gap-3 overflow-hidden px-3 py-4 text-[0.9rem] leading-snug"
          aria-label="Example WhatsApp conversation"
          aria-live="polite"
        >
          <AnimatePresence initial={false}>
            {msgs.slice(0, visible).map((m, i) => (
              <motion.div
                key={i}
                layout
                initial={{ opacity: 0, y: 18, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className={i === 0 ? "flex justify-end" : ""}
              >
                {m}
              </motion.div>
            ))}
          </AnimatePresence>
          {typing && (
            <div className="tp-typing flex w-16 gap-1.5 rounded-2xl rounded-tl-sm border-2 border-cocoa/15 bg-white px-3 py-2.5" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
          )}
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border-t-2 border-cocoa/10 bg-white px-4 py-3 text-sm"
        >
          Say hello on WhatsApp
          <span className="grid size-9 place-items-center rounded-full bg-wa text-white" aria-hidden="true">
            ➤
          </span>
        </a>
      </div>
    </div>
  );
}

function Bubble({ me, children }: { me?: boolean; children: React.ReactNode }) {
  return (
    <p
      className={`max-w-[82%] rounded-2xl border-2 px-3 py-2 ${
        me ? "ml-auto rounded-tr-sm border-cocoa bg-honey" : "rounded-tl-sm border-cocoa/15 bg-white"
      }`}
    >
      {children}
    </p>
  );
}
