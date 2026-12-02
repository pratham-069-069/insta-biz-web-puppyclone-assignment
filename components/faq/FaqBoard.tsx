"use client";

import { useMemo, useState } from "react";
import { Accordion } from "@/components/ui/Accordion";
import { SearchIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import type { Faq } from "@/data/types";

const PINS = ["#c0602c", "#2f6fa8", "#d9a23a", "#c4506a"];

/** Corkboard of pinned question notes with a live search. */
export function FaqBoard({ faqs, whatsappHref }: { faqs: Faq[]; whatsappHref: string }) {
  const [q, setQ] = useState("");
  const shown = useMemo(() => {
    const words = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return faqs;
    return faqs.filter((f) => words.every((w) => `${f.q} ${f.a}`.toLowerCase().includes(w)));
  }, [faqs, q]);

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 [&>*]:min-w-0">
      <aside className="lg:col-span-4">
        <label htmlFor="faq-search" className="font-hand text-lg text-honey">
          sniff out a question
        </label>
        <div className="relative mt-3 max-w-sm">
          <SearchIcon className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-cocoa" />
          <input
            id="faq-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="delivery, Korea, vaccinated…"
            className="field !rounded-full !py-3 !pl-12 text-cocoa"
          />
        </div>
        <p className="mt-4 text-sm font-semibold text-milk/80" role="status" aria-live="polite">
          {shown.length} {shown.length === 1 ? "note" : "notes"} on the board
        </p>
        <div className="mt-6 hidden w-32 lg:block">
          <span aria-hidden="true" className="mb-1 ml-16 grid size-10 place-items-center rounded-full border-2 border-cocoa bg-milk font-plush text-xl font-black text-rust">
            ?
          </span>
          <Teddy pose="sit" />
        </div>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6">
          Ask your own question
        </a>
      </aside>

      <div className="lg:col-span-8">
        <div className="tp-cork rounded-[1.5rem] border-[3px] border-cocoa p-4 shadow-[inset_0_0_0_10px_#8c5a2b] sm:p-8 md:p-10">
          {shown.length ? (
            <Accordion
              items={shown.map((f) => ({ id: f.q, title: f.q, body: f.a }))}
              className="space-y-7"
              itemClassName={(i, open) =>
                `relative border-[3px] border-cocoa bg-milk px-5 pt-6 pb-5 text-cocoa transition-[rotate,scale,box-shadow] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  i % 2 ? "sm:ml-10" : "sm:mr-10"
                } ${
                  open
                    ? "z-10 rotate-0 scale-[1.015] shadow-[8px_14px_0_rgb(42_23_14/0.25)]"
                    : `shadow-[3px_5px_0_rgb(42_23_14/0.3)] ${i % 2 ? "rotate-[0.6deg]" : "-rotate-[0.6deg]"}`
                }`
              }
              renderDecor={(i) => (
                <span
                  aria-hidden="true"
                  className="absolute -top-3 left-1/2 size-5 -translate-x-1/2 rounded-full border-2 border-cocoa"
                  style={{ background: PINS[i % PINS.length] }}
                />
              )}
            />
          ) : (
            <p className="rounded-lg bg-milk p-6 text-center text-cocoa">
              No notes match &ldquo;{q}&rdquo;. Try another word, or ask us directly on WhatsApp.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
