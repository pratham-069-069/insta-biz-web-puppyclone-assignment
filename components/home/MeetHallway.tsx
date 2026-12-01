import Image from "next/image";
import Link from "next/link";
import { availablePuppies, hasVideo, metaParts, objectPosition } from "@/lib/puppies";
import { Button } from "@/components/ui/Button";
import { PawIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import type { Puppy } from "@/data/types";

const DOOR_COLOURS = ["#a3491c", "#5b3a26", "#d58a3c", "#b8644a", "#7a4a2c"];

/**
 * "Meet the pups": a hallway of arched wooden doors, one per available puppy.
 * Static horizontal scroller for now; phase 2 pins this section and drives
 * .tp-hallway__track with scroll (doors swing open as Teddy walks past).
 */
export function MeetHallway() {
  return (
    <section data-scene="meet" className="tp-scene tp-scene--meet overflow-hidden pt-20 md:pt-28" aria-labelledby="meet-title">
      <div className="container-tp flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 id="meet-title" className="font-plush text-5xl font-black md:text-7xl">
            Meet the pups
          </h2>
          <p className="mt-3 text-lg text-cocoa-soft">Real puppies, real photos, looking for their families right now.</p>
        </div>
        <Button href="/puppies" className="self-start md:self-auto">
          See all available puppies
        </Button>
      </div>

      <div className="relative mt-12 md:mt-16">
        <div className="tp-hallway__track flex snap-x snap-mandatory gap-8 overflow-x-auto px-5 pb-0 md:gap-16 md:px-14">
          <div data-pup-stop data-pose="sit" className="hidden w-48 shrink-0 self-end pb-2 lg:block">
            <Teddy pose="sit" className="w-44" />
          </div>
          {availablePuppies.map((p, i) => (
            <Door key={p.slug} puppy={p} colour={DOOR_COLOURS[i % DOOR_COLOURS.length]} />
          ))}
          <Link
            href="/puppies"
            className="group flex w-56 shrink-0 snap-center flex-col justify-end md:w-60"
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
          <span className="w-2 shrink-0" aria-hidden="true" />
        </div>
        {/* floorboards */}
        <div className="tp-wood h-20 border-t-[3px] border-cocoa bg-[linear-gradient(#e6a961,#d9964a)] md:h-28" />
      </div>
    </section>
  );
}

function Door({ puppy: p, colour }: { puppy: Puppy; colour: string }) {
  const meta = [...metaParts(p), ...(hasVideo(p) ? ["with video"] : [])].join(", ");
  return (
    <article className="flex w-56 shrink-0 snap-center flex-col items-center md:w-60">
      <header className="mb-5 flex min-h-32 flex-col justify-end text-center">
        <h3 className="font-plush text-2xl leading-tight font-black md:text-3xl">{p.displayName}</h3>
        <p className="mt-1 text-sm text-cocoa-soft">{meta}</p>
      </header>
      <Link
        href={`/puppies/${p.slug}`}
        className="group relative block h-72 w-full md:h-80"
        aria-label={`Meet ${p.displayName}`}
      >
        {/* doorway with the puppy inside */}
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
        {/* the door leaf, swung open to the left */}
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-full origin-left rounded-t-full border-[3px] border-b-0 border-cocoa transition-transform duration-700 [transform:perspective(1400px)_rotateY(-80deg)] group-hover:[transform:perspective(1400px)_rotateY(-84deg)]"
          style={{ backgroundColor: colour }}
        >
          <span className="absolute inset-x-[14%] top-[13%] bottom-[6%] rounded-t-full border-2 border-white/25" />
          <PawIcon className="absolute top-[18%] left-1/2 size-8 -translate-x-1/2 text-white/40" />
          <span className="absolute top-[60%] right-[9%] size-3 rounded-full border-2 border-cocoa bg-honey" />
        </span>
        <span className="tag-hand absolute top-10 -right-3 rotate-6">Available</span>
      </Link>
    </article>
  );
}
