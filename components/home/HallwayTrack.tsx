"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { hasVideo, metaParts, objectPosition } from "@/lib/puppies";
import { PawIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import type { Puppy } from "@/data/types";

const DOOR_COLOURS = ["#a3491c", "#5b3a26", "#d58a3c", "#b8644a", "#7a4a2c"];

export function HallwayTrack({ puppies, heading }: { puppies: Puppy[]; heading: ReactNode }) {
  const reduced = useReducedMotion();
  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [pin, setPin] = useState(false);
  const [distance, setDistance] = useState(0);

  // Pin only on md+ and when motion is allowed; measure how far the track must travel.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const measure = () => {
      const on = mq.matches && !reduced;
      setPin(on);
      if (on && track.current) {
        setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth));
      }
    };
    measure();
    mq.addEventListener("change", measure);
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    return () => {
      mq.removeEventListener("change", measure);
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, [reduced]);

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0.04, 0.96], [0, -distance], { clamp: true });
  // The floor boards slide with the doors, so Teddy appears to walk along them.
  const floorX = useTransform(x, (v) => `${v}px 0`);

  // A door is open while it sits in the left ~60% of the screen and closes again
  // when it slides back out (scrolling up reverses everything).
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    // Pinned (desktop) doors are synced from the track position below; when
    // unpinned (phones: a vertical stack) a door opens once its middle is above
    // ~70% of the screen and closes again when scrolled back below.
    const sync = () => {
      if (pin) return;
      const vh = window.innerHeight;
      const limitX = window.innerWidth * 0.36;
      const stacked = window.matchMedia("(max-width: 767px)").matches;
      el.querySelectorAll<HTMLElement>("[data-door]").forEach((d) => {
        const r = d.getBoundingClientRect();
        const open = stacked ? r.top + r.height / 2 < vh * 0.7 : r.left + r.width / 2 < limitX && r.top < vh;
        if (d.dataset.open !== String(open)) d.dataset.open = String(open);
      });
    };
    sync();
    el.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      el.removeEventListener("scroll", sync);
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
    };
  }, [pin, distance]);
  useMotionValueEvent(x, "change", () => {
    const el = track.current;
    if (!el) return;
    const limit = window.innerWidth * 0.36;
    el.querySelectorAll<HTMLElement>("[data-door]").forEach((d) => {
      const r = d.getBoundingClientRect();
      const open = r.left + r.width / 2 < limit && r.right > 0;
      if (d.dataset.open !== String(open)) d.dataset.open = String(open);
    });
  });

  return (
    <div
      ref={section}
      className="relative"
      data-pin-range={pin ? "" : undefined}
      style={pin ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div
        className={
          pin
            ? "sticky top-0 flex h-screen flex-col justify-end overflow-hidden pt-24"
            : "pt-20"
        }
      >
        <div className={pin ? "mb-auto pt-4" : ""}>{heading}</div>
        <div className="relative mt-10">
          <motion.div
            ref={track}
            style={pin ? { x } : undefined}
            className={`tp-hallway__track flex gap-10 px-5 will-change-transform md:gap-16 md:px-14 ${
              pin ? "w-max" : "flex-col items-center gap-14 md:flex-row md:items-end md:overflow-x-auto"
            }`}
          >
            <div data-pup-stop="skip" className="hidden w-44 shrink-0 self-end lg:block">
              <Teddy pose="sit" className="w-44" />
            </div>
            {puppies.map((p, i) => (
              <Door key={p.slug} puppy={p} colour={DOOR_COLOURS[i % DOOR_COLOURS.length]} />
            ))}
            <Link
              href="/puppies"
              className="group flex w-full max-w-xs shrink-0 flex-col justify-end md:w-60 md:max-w-none"
              aria-label="Meet them all: see every available puppy"
            >
              <span className="grid h-72 place-items-center rounded-t-full border-[3px] border-b-0 border-dashed border-cocoa md:h-80">
                <span className="font-plush text-3xl font-black underline decoration-rust decoration-3 underline-offset-4 transition-transform group-hover:-translate-y-1">
                  Meet
                  <br />
                  them all
                </span>
              </span>
            </Link>
            <span className="w-2 shrink-0 md:w-24" aria-hidden="true" />
          </motion.div>
          {/* floorboards */}
          <motion.div
            data-hall-floor
            className="tp-wood h-20 border-t-[3px] border-cocoa bg-[#dc9b52] md:h-24"
            style={pin ? { backgroundPosition: floorX, backgroundSize: "240px 100%" } : undefined}
          />
        </div>
      </div>
    </div>
  );
}

function Door({ puppy: p, colour }: { puppy: Puppy; colour: string }) {
  const meta = [...metaParts(p), ...(hasVideo(p) ? ["with video"] : [])].join(", ");
  return (
    <article data-door data-open="false" className="flex w-full max-w-xs shrink-0 flex-col items-center md:w-60 md:max-w-none">
      <header className="mb-5 flex min-h-32 flex-col justify-end text-center">
        <h3 className="font-plush text-2xl leading-tight font-black md:text-3xl">{p.displayName}</h3>
        <p className="mt-1 text-sm text-cocoa-soft">{meta}</p>
      </header>
      {/* opens once the door is in the left ~60% of the screen */}
        <Link
          href={`/puppies/${p.slug}`}
          className="tp-door-link group relative block h-96 w-full md:h-80"
          aria-label={`Meet ${p.displayName}`}
        >
          <span className="absolute inset-0 overflow-hidden rounded-t-full border-[3px] border-b-0 border-cocoa bg-honey-soft">
            <Image
              src={p.cover.src}
              alt={p.cover.alt}
              fill
              sizes="240px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              style={{ objectPosition: objectPosition(p.cover.focal), backgroundColor: p.cover.color }}
            />
          </span>
          <span
            aria-hidden="true"
            className="tp-door-leaf absolute inset-y-0 left-0 w-full rounded-t-full border-[3px] border-b-0 border-cocoa"
            style={{ backgroundColor: colour }}
          >
            <span className="absolute inset-x-[14%] top-[13%] bottom-[6%] rounded-t-full border-2 border-white/25" />
            <PawIcon className="absolute top-[18%] left-1/2 size-8 -translate-x-1/2 text-white/40" />
            <span className="absolute top-[60%] right-[9%] size-3 rounded-full border-2 border-cocoa bg-honey" />
          </span>
          <span className="tag-hand tp-tag absolute top-10 -right-3 rotate-6">Available</span>
        </Link>
    </article>
  );
}
