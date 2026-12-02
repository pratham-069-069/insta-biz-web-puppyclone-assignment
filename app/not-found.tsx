import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Teddy } from "@/components/ui/Teddy";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="bg-[linear-gradient(#fffdf8,#fbe3b4)] py-16 md:py-24">
      <div className="container-tp flex flex-col items-center text-center">
        <div className="tp-poster relative w-full max-w-md -rotate-2 border-[3px] border-cocoa bg-milk p-8 shadow-[8px_10px_0_rgb(42_23_14/0.15)]">
          <span aria-hidden="true" className="absolute -top-3 left-1/2 size-5 -translate-x-1/2 rounded-full border-2 border-cocoa bg-rust" />
          <p className="font-plush text-4xl font-black tracking-wide uppercase">Missing</p>
          <p className="mt-1 font-hand text-lg text-rust">have you seen this page?</p>
          <p className="mt-6 font-plush text-8xl font-black text-rust">404</p>
          <p className="mt-6 text-cocoa-soft">
            One page, last seen wandering off. It answers to the address you typed, but it isn&apos;t here any more.
            Teddy is on the case.
          </p>
          <p className="mt-5 font-hand">if found, take a tab:</p>
          <div aria-hidden="true" className="mt-2 flex justify-center gap-1">
            {Array.from({ length: 7 }).map((_, i) => (
              <span key={i} className={`h-10 w-6 origin-top border-x border-dashed border-cocoa/40 text-[0.6rem] transition-[rotate,background-color] duration-[450ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] [writing-mode:vertical-rl] hover:bg-honey-soft ${i % 2 ? "hover:-rotate-[8deg]" : "hover:rotate-[8deg]"}`}>
                home
              </span>
            ))}
          </div>
        </div>
        <Teddy pose="sit" className="mt-10 w-36" label="Teddy, sniffing out the missing page" />
        <h1 className="mt-6 font-plush text-4xl font-black">This page has wandered off</h1>
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href="/">Back home</Button>
          <Button href="/puppies" variant="ghost">
            See available puppies
          </Button>
        </div>
      </div>
    </section>
  );
}
