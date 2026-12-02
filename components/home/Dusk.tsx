import Image from "next/image";
import Link from "next/link";
import { captionedFamilies, testimonial } from "@/data/families";
import { objectPosition } from "@/lib/puppies";
import { Button } from "@/components/ui/Button";
import { Teddy } from "@/components/ui/Teddy";
import { Reveal } from "@/components/motion/Reveal";
import { ScrollSun } from "@/components/motion/ScrollSun";

const TILT_DEG = ["-3deg", "2deg", "-1deg", "3deg", "1deg", "-2deg", "2deg", "-3deg"];
const TAPE = ["bg-white/50", "bg-pink-200/70", "bg-amber-100/70", "bg-white/40"];

/** "Happy families & puppies": sunset skyline, testimonial, and a wall of polaroids. */
export function Dusk() {
  return (
    <section data-scene="dusk" className="tp-scene tp-scene--dusk overflow-hidden pt-16 md:pt-24" aria-labelledby="dusk-title">
      {/* sunset skyline */}
      <div aria-hidden="true" className="relative h-32 md:h-44">
        <ScrollSun className="absolute right-[24%] bottom-2" />
        <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-full w-full">
          <path
            d="M0 160V118h40v-12h40v-30h30v30h50V92h40v26h60V70h50v-20h40v20h40v40h70V30h60v80h50V60h30V40h12V0h12v40h12v20h40v58h60V82h30v-20h40v56h70V90h40v20h40v-36h60v60h60V96h50v20h40v44Z"
            fill="#8c4423"
            opacity=".85"
          />
        </svg>
      </div>

      <div className="container-tp grid items-end gap-10 pt-10 md:grid-cols-2">
        <Reveal>
          <h2 id="dusk-title" className="font-plush text-5xl font-black md:text-7xl">
            Happy families &amp; puppies
          </h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-milk/85">
            We are truly honored to see our puppies become cherished members of loving families. These heartwarming
            moments have been shared by our valued clients who welcomed a Teddy Pup into their homes and hearts.
          </p>
        </Reveal>
        <Reveal delay={0.15}>
        <figure className="relative ml-auto max-w-lg rotate-1 rounded-[1.5rem] border-[3px] border-cocoa bg-milk p-6 text-cocoa shadow-[6px_8px_0_0_rgb(42_23_14/0.4)]">
          <blockquote className="font-serif text-lg leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</blockquote>
          <figcaption className="mt-4 font-hand text-rust">
            {testimonial.author}, {testimonial.place}
          </figcaption>
          <span aria-hidden="true" className="absolute -bottom-3 left-10 size-5 rotate-45 border-r-[3px] border-b-[3px] border-cocoa bg-milk" />
        </figure>
        </Reveal>
      </div>

      {/* the wall */}
      <div className="container-tp mt-14">
        <div className="relative rounded-t-xl border-x-[3px] border-t-[10px] border-[#5a2e17] bg-[repeating-linear-gradient(180deg,#7b4022_0_38px,#6f391e_38px_40px)] px-4 pt-10 pb-0 md:px-10">
          <ul className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-8">
            {captionedFamilies.map((f, i) => (
              <li key={f.src} className="relative">
                <Reveal once={false} delay={(i % 4) * 0.08}>
                <Link
                  href="/happy-families"
                  aria-label={`${f.caption} — see every happy family`}
                  className="tp-print-btn relative block"
                  style={{ "--tilt": TILT_DEG[i % TILT_DEG.length] } as React.CSSProperties}
                >
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 left-1/2 z-10 h-5 w-20 -translate-x-1/2 -rotate-3 ${TAPE[i % TAPE.length]}`}
                />
                <figure className="tp-polaroid bg-[#fffefb] p-2 pb-3 text-cocoa md:p-3">
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={f.src}
                      alt={f.alt}
                      fill
                      sizes="(min-width: 768px) 280px, 45vw"
                      className="object-cover"
                      style={{ objectPosition: objectPosition(f.focal), backgroundColor: f.color }}
                    />
                  </div>
                  <figcaption className="mt-2 text-center font-hand text-sm">{f.caption}</figcaption>
                </figure>
                </Link>
                </Reveal>
              </li>
            ))}
          </ul>

          {/* lamp, door, cta */}
          <div className="relative mt-12 flex h-44 items-end justify-between md:h-56">
            <div aria-hidden="true" className="flex h-full flex-col items-center self-end">
              <span className="size-9 rounded-t-xl rounded-b-md border-[3px] border-cocoa bg-moon shadow-[0_0_40px_14px_rgb(255_217_138/0.4)]" />
              <span className="w-2 flex-1 bg-cocoa" />
            </div>
            <div aria-hidden="true" className="absolute bottom-0 left-1/2 h-40 w-28 -translate-x-1/2 rounded-t-full border-[3px] border-cocoa bg-[#c96f30] p-1.5 md:h-48 md:w-32">
              <span className="block h-full rounded-t-full border-[3px] border-cocoa bg-[linear-gradient(90deg,#a3491c_49%,#2a170e_49%_51%,#a3491c_51%)]" />
            </div>
            <div data-pup-stop data-say="so many friends!" data-pose="sit" className="absolute bottom-0 left-[58%] hidden w-28 md:block">
              <Teddy pose="sit" />
            </div>
            <Button href="/happy-families" className="mb-6">
              See every happy family
            </Button>
          </div>
        </div>
        <div aria-hidden="true" className="h-8 border-t-[3px] border-cocoa bg-[repeating-linear-gradient(90deg,#3d2214_0_94px,#2a170e_94px_96px)]" />
      </div>
    </section>
  );
}
