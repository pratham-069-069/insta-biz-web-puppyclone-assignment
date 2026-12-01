import Image from "next/image";
import { getPuppy, objectPosition } from "@/lib/puppies";
import { whatsappHref } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Scallops } from "@/components/ui/Decor";
import { Teddy } from "@/components/ui/Teddy";

// Arched photos peeking over the blanket: [slug, width rem, height rem, hide on mobile]
const ARCHES: [string, number, number, boolean][] = [
  ["toy-poodle-male-female", 8.5, 7.5, false],
  ["korean-teacup-pomeranian-male", 10, 10.5, false],
  ["korean-teacup-poodle-female", 9, 4.5, true],
  ["maltipoo-cavapoo-male", 9, 8, false],
  ["maltipoo-female-2", 10.5, 11, true],
  ["maltipoo-female", 8.5, 6, false],
];

export function Hero() {
  const arches = ARCHES.map(([slug, w, h, hideSm]) => ({ p: getPuppy(slug)!, w, h, hideSm }));
  const left = arches.slice(0, 3);
  const right = arches.slice(3);

  return (
    <section data-scene="hero" className="tp-scene tp-scene--hero overflow-hidden" aria-labelledby="hero-title">
      {/* warm glow behind the headline */}
      <div
        aria-hidden="true"
        className="tp-sunrise pointer-events-none absolute inset-x-0 top-1/4 mx-auto h-[36rem] max-w-3xl rounded-full bg-[radial-gradient(closest-side,#fde3b0_0%,transparent_75%)] opacity-80"
      />
      <div className="container-tp relative pt-10 text-center md:pt-14">
        <p className="inline-block font-hand text-xl text-rust md:text-2xl">
          every puppy is family
          <svg viewBox="0 0 260 10" className="mx-auto -mt-1 block w-full" aria-hidden="true">
            <path d="M3 6c40-5 80 3 128-1s88-3 126 1" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          </svg>
        </p>
        <h1 id="hero-title" className="mx-auto mt-3 max-w-4xl font-plush text-[2.9rem] font-black sm:text-7xl md:text-[6.2rem]">
          Premium teacup <br className="hidden sm:block" />
          puppies in Dubai
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-cocoa-soft">
          Meet your new best friend in our Dubai showroom, or order a rare miniature breed from trusted breeders
          worldwide.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href="/puppies" className="w-full max-w-xs sm:w-auto">
            View available puppies
          </Button>
          <Button href={whatsappHref} variant="ghost" className="w-full max-w-xs sm:w-auto">
            Enquire on WhatsApp
          </Button>
        </div>
      </div>

      {/* Puppies peeking over the blanket. Phase 2: mascot walks in from [data-pup-stop]. */}
      <div className="relative mt-14 md:mt-20">
        <div className="mx-auto flex max-w-[90rem] items-end justify-between gap-2 px-1 md:gap-4 md:px-12">
          <ArchGroup items={left} offset={0} />
          <div data-pup-stop="static" data-pose="peek" className="relative z-10 w-28 shrink-0 translate-y-3 overflow-hidden sm:w-36 md:w-48">
            <p className="tag-hand absolute top-0 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap tp-peek-say">peekaboo!</p>
            <Teddy pose="peek" className="tp-peek mt-7" label="Teddy, the TeddyPups puppy, peeking over the quilt" />
          </div>
          <ArchGroup items={right} offset={3} />
        </div>
        <p
          aria-hidden="true"
          className="tag-hand absolute top-0 left-[28%] hidden -rotate-3 md:block"
        >
          {getPuppy("korean-teacup-pomeranian-male")!.breed}
        </p>
        <div className="tp-quilt relative -mt-6 h-24 md:h-36">
          <Scallops className="absolute -top-4 left-0 block" fill="#fdeed2" />
        </div>
      </div>
    </section>
  );
}

function ArchGroup({
  items,
  offset,
}: {
  items: { p: NonNullable<ReturnType<typeof getPuppy>>; w: number; h: number; hideSm: boolean }[];
  offset: number;
}) {
  return (
    <ul className="flex flex-1 items-end justify-around gap-1 md:gap-3">
      {items.map(({ p, w, h, hideSm }, i) => (
        <li
          key={p.slug}
          className={`tp-pop relative overflow-hidden rounded-t-full border-[3px] border-b-0 border-cocoa bg-honey-soft transition-transform duration-300 hover:-translate-y-2 ${hideSm ? "hidden sm:block" : ""}`}
          style={{
            width: `clamp(4rem, ${w}vw, ${w}rem)`,
            height: `clamp(4.5rem, ${h + 2}vw, ${h}rem)`,
            animationDelay: `${0.5 + (offset + i) * 0.09}s`,
          }}
        >
          <Image
            src={p.cover.src}
            alt={p.cover.alt}
            fill
            sizes="(min-width: 768px) 170px, 90px"
            className="object-cover"
            style={{ objectPosition: objectPosition(p.cover.focal), backgroundColor: p.cover.color }}
            priority
          />
        </li>
      ))}
    </ul>
  );
}
