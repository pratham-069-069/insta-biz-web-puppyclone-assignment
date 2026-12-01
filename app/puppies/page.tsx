import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { availablePuppies, goneHomePuppies, objectPosition } from "@/lib/puppies";
import { PuppyFiltersBoard } from "@/components/puppies/PuppyFilters";
import { PuppyCard } from "@/components/puppies/PuppyCard";
import { Button } from "@/components/ui/Button";
import { FooterWave } from "@/components/ui/Decor";
import { Teddy } from "@/components/ui/Teddy";

export const metadata: Metadata = {
  title: "Available puppies",
  description:
    "Teacup and teddy bear puppies available now in Dubai and imported from trusted breeders — every listing shows real photos of the puppy.",
  alternates: { canonical: "/puppies" },
  openGraph: { title: "Available puppies | TeddyPups U.A.E.", url: "/puppies" },
};

export default function PuppiesPage() {
  return (
    <>
      <section className="bg-cream bg-paper pt-10 pb-20 md:pt-16" aria-labelledby="puppies-title">
        <div className="container-tp">
          <div className="flex items-start justify-between gap-6">
            <div>
              <p className="font-hand text-lg text-rust">from Teddy&apos;s sketchbook</p>
              <h1 id="puppies-title" className="relative mt-2 inline-block font-plush text-5xl font-black md:text-8xl">
                Available puppies
                <svg viewBox="0 0 600 20" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-4 w-full text-rust" aria-hidden="true">
                  <path d="M4 14C120 2 300 4 596 10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </h1>
              <p className="mt-8 max-w-lg text-lg leading-relaxed text-cocoa-soft">
                Every listing shows real photos of the actual puppy. Open a profile to see them all, then ask us about
                them on WhatsApp.
              </p>
            </div>
            <figure className="hidden shrink-0 text-center md:block">
              <div className="grid size-44 place-items-center rounded-full border-[3px] border-cocoa bg-butter">
                <Teddy pose="sit" className="w-32" label="Teddy's self-portrait" />
              </div>
              <figcaption className="mt-2 font-hand">self-portrait</figcaption>
            </figure>
          </div>

          <Suspense fallback={<StaticGrid />}>
            <PuppyFiltersBoard puppies={availablePuppies} />
          </Suspense>
        </div>
      </section>

      <section className="bg-butter py-16 md:py-20" aria-labelledby="gone-title">
        <div className="container-tp grid items-center gap-10 lg:grid-cols-[1fr_2fr]">
          <div>
            <h2 id="gone-title" className="font-plush text-5xl font-black">
              Already gone home
            </h2>
            <p className="mt-3 text-cocoa-soft">These puppies have found their families.</p>
            <Button href="/gone-home" className="mt-6">
              See the puppies who&apos;ve gone home
            </Button>
          </div>
          <ul className="flex flex-wrap justify-center gap-6 lg:justify-end">
            {goneHomePuppies.slice(0, 5).map((p) => (
              <li key={p.slug}>
                <Link href={`/puppies/${p.slug}`} className="group block text-center">
                  <span className="relative block size-24 overflow-hidden rounded-full border-[3px] border-cocoa md:size-28">
                    <Image
                      src={p.cover.src}
                      alt={p.cover.alt}
                      fill
                      sizes="112px"
                      className="object-cover transition-transform group-hover:scale-105"
                      style={{ objectPosition: objectPosition(p.cover.focal) }}
                    />
                  </span>
                  <span className="tag-hand tp-gone-stamp relative -mt-3 inline-block -rotate-6 text-xs text-rust">gone home ♥</span>
                  <span className="mt-1 block font-plush text-lg font-black">{p.displayName}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <FooterWave from="var(--color-butter)" />
    </>
  );
}

function StaticGrid() {
  return (
    <>
      <p className="mt-10 font-hand text-lg">{availablePuppies.length} puppies looking for a home</p>
      <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
        {availablePuppies.map((p, i) => (
          <li key={p.slug}>
            <PuppyCard puppy={p} index={i} />
          </li>
        ))}
      </ul>
    </>
  );
}
