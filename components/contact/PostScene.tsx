"use client";

import { useEffect, useState } from "react";
import { PawIcon } from "@/components/ui/Icons";

type Phase = "sealing" | "posting" | "sent";

/**
 * After a successful letter: the sheet folds, drops into an envelope, the flap
 * closes, the envelope is posted into a little mailbox (box hops, flag pops up)
 * and a "Letter posted!" note appears. Reduced motion jumps straight to "sent".
 */
export function PostScene({ whatsappHref }: { whatsappHref: string }) {
  const [phase, setPhase] = useState<Phase>("sealing");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setPhase("sent");
      return;
    }
    const a = window.setTimeout(() => setPhase("posting"), 1100);
    const b = window.setTimeout(() => setPhase("sent"), 2300);
    return () => {
      window.clearTimeout(a);
      window.clearTimeout(b);
    };
  }, []);

  return (
    <div className="tp-post relative py-6" data-phase={phase} role="status" aria-live="polite">
      <div aria-hidden="true" className="relative mx-auto h-52 max-w-md">
        {/* folding sheet */}
        <div className="tp-post__sheet absolute top-0 left-[18%] h-36 w-48 origin-bottom rounded-md border-2 border-cocoa/40 bg-[repeating-linear-gradient(transparent_0_16px,rgb(42_23_14/0.12)_16px_17px)] bg-white" />
        {/* envelope */}
        <div className="tp-post__envelope absolute bottom-6 left-[14%] h-28 w-52">
          <div className="absolute inset-0 rounded-md border-[3px] border-cocoa bg-butter" />
          <div className="absolute inset-x-0 bottom-0 h-full overflow-hidden rounded-md">
            <div className="absolute -bottom-16 left-1/2 size-40 -translate-x-1/2 rotate-45 border-[3px] border-cocoa/30" />
          </div>
          <div className="tp-post__flap absolute inset-x-0 top-0 h-16 origin-top [clip-path:polygon(0_0,100%_0,50%_100%)] bg-honey" />
          <PawIcon className="absolute right-3 bottom-3 size-6 text-rust" />
        </div>
        {/* mailbox */}
        <div className="tp-post__box absolute right-0 bottom-0 w-28">
          <div className="tp-post__flag absolute -right-3 bottom-16 h-14 w-2 origin-bottom bg-cocoa">
            <span className="absolute top-0 left-2 h-5 w-7 rounded-r-sm bg-rust" />
          </div>
          <div className="relative h-24 rounded-t-[3rem] border-[3px] border-cocoa bg-[#c96f30]">
            <span className="absolute top-8 left-1/2 h-2.5 w-14 -translate-x-1/2 rounded-full bg-cocoa" />
          </div>
          <div className="mx-auto h-8 w-3 bg-cocoa" />
        </div>
      </div>
      <div className="tp-post__sent mt-4 text-center">
        <p className="font-hand text-3xl text-rust">Letter posted!</p>
        <p className="mx-auto mt-3 max-w-md text-cocoa-soft">
          Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.
        </p>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6">
          Message us on WhatsApp
        </a>
      </div>
    </div>
  );
}
