import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { goneHomePuppies, objectPosition, sexLabel } from "@/lib/puppies";
import { Button } from "@/components/ui/Button";
import { FooterWave } from "@/components/ui/Decor";
import { HeartIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Gone home",
  description: "TeddyPups puppies who have already joined their families.",
  alternates: { canonical: "/gone-home" },
  openGraph: { title: "Gone home | TeddyPups U.A.E.", url: "/gone-home" },
};

export default function GoneHomePage() {
  return (
    <>
      <div className="bg-cream bg-paper">
        <div className="container-tp pt-12 pb-20 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-8">
            <div>
              <h1 className="flex items-start gap-3 font-plush text-6xl font-black md:text-8xl">
                Gone home <HeartIcon className="mt-2 size-10 text-rust md:size-12" />
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-cocoa-soft">
                Every puppy here has already joined a loving family. Looking for one just like them? Tell us — we&apos;ll
                help you find your match.
              </p>
              <Button href="/puppies" className="mt-7">
                See available puppies
              </Button>
            </div>
            <div aria-hidden="true" className="hidden w-48 md:block">
              <Teddy pose="peek" className="mx-auto -mb-3 w-24" />
              <div className="h-6 rounded-t-md border-[3px] border-cocoa bg-[repeating-linear-gradient(90deg,#c0602c_0_14px,#fff_14px_28px)]" />
              <div className="border-[3px] border-t-0 border-cocoa bg-butter py-3 text-center font-plush text-lg font-black">
                tickets home
              </div>
            </div>
          </div>

          <ul className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {goneHomePuppies.map((p, i) => (
              <Reveal as="li" key={p.slug} delay={(i % 3) * 0.07}>
                <Link
                  href={`/puppies/${p.slug}`}
                  className="group flex items-stretch drop-shadow-[5px_7px_0_rgb(42_23_14/0.16)] transition-[translate,rotate,filter] duration-[450ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1 hover:-rotate-1 hover:drop-shadow-[8px_12px_0_rgb(42_23_14/0.18)]"
                >
                  <span className="relative flex flex-1 items-center gap-4 rounded-l-xl border-[3px] border-r-0 border-cocoa bg-milk p-4 shadow-[4px_5px_0_rgb(42_23_14/0.15)]">
                    <span className="relative size-20 shrink-0 overflow-hidden rounded-full border-[3px] border-cocoa">
                      <Image
                        src={p.cover.src}
                        alt={p.cover.alt}
                        fill
                        sizes="80px"
                        className="object-cover"
                        style={{ objectPosition: objectPosition(p.cover.focal) }}
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-hand text-xs text-rust">one ticket home</span>
                      <span className="block font-plush text-2xl font-black">{p.displayName}</span>
                      <span className="block text-sm text-cocoa-soft">
                        {p.name ? `${p.breed}, ${sexLabel(p)}` : sexLabel(p).replace(/^./, (c) => c.toUpperCase())}
                      </span>
                      <span className="mt-2 flex items-center gap-2 text-[0.7rem] font-bold tracking-wider uppercase">
                        {p.origin === "local" ? "Dubai showroom" : "TeddyPups"}
                        <span aria-hidden="true" className="w-8 border-t-2 border-dotted border-rust" />
                        home ♥
                      </span>
                    </span>
                  </span>
                  {/* perforated stub */}
                  <span className="relative grid w-12 origin-top-left place-items-center rounded-r-xl border-[3px] border-l-2 border-dashed border-cocoa bg-honey transition-[rotate] duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:rotate-[7deg]">
                    <span className="rotate-90 font-plush text-sm font-black whitespace-nowrap">admit one</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
      <FooterWave from="#fffdf8" />
    </>
  );
}
