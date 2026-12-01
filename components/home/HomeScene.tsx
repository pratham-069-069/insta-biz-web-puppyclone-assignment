import Image from "next/image";
import { getPuppy, objectPosition } from "@/lib/puppies";
import { whatsappHref } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Teddy } from "@/components/ui/Teddy";
import { InView, Reveal } from "@/components/motion/Reveal";

/** "Ready to meet your new best friend?": a little house with the door open. */
export function HomeScene() {
  const max = getPuppy("maltipoo-max-male")!;
  return (
    <section data-scene="home" className="tp-scene tp-scene--home overflow-hidden pt-16 pb-24 md:pt-24" aria-labelledby="home-title">
      <div className="container-tp text-center">
        <Reveal>
          <h2 id="home-title" className="mx-auto max-w-4xl font-plush text-5xl font-black md:text-7xl">
            Ready to meet your new best friend?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-milk/80">
            Bring home a healthy, happy teacup or designer puppy with expert guidance every step of the way. We help you
            find the right match and ensure a smooth, safe delivery across the UAE.
          </p>
        </Reveal>

        {/* house front */}
        <div className="relative mx-auto mt-14 max-w-2xl">
          <div className="relative mx-auto h-80 rounded-t-[1.75rem] bg-[repeating-linear-gradient(180deg,#5b3522_0_30px,#4d2b19_30px_32px)] md:h-96">
            <div aria-hidden="true" className="absolute inset-0 rounded-t-[1.75rem] bg-[radial-gradient(circle_at_50%_55%,rgb(255_217_138/0.3),transparent_55%)]" />
            {/* doorway */}
            <InView
              amount={0.6}
              className="absolute bottom-0 left-1/2 h-64 w-40 -translate-x-1/2 rounded-t-full border-[3px] border-cocoa bg-[#c96f30] p-2 md:h-80 md:w-48"
            >
              <div className="relative h-full rounded-t-full border-[3px] border-cocoa bg-honey-soft">
                <div className="absolute inset-0 overflow-hidden rounded-t-full">
                <Image
                  src={max.cover.src}
                  alt="Max, waiting inside"
                  fill
                  sizes="200px"
                  className="object-cover"
                  style={{ objectPosition: objectPosition(max.cover.focal) }}
                />
                </div>
                {/* door leaf: swings open when the house comes into view */}
                <span
                  aria-hidden="true"
                  className="tp-house-door absolute -inset-[3px] rounded-t-full border-[3px] border-cocoa bg-[linear-gradient(90deg,#a3491c_49%,#7e3612_49%_51%,#a3491c_51%)]"
                >
                  <span className="absolute top-[22%] left-1/2 size-10 -translate-x-1/2 rounded-full border-[3px] border-cocoa bg-moon" />
                  <span className="absolute top-[58%] right-[12%] size-3 rounded-full border-2 border-cocoa bg-honey" />
                </span>
              </div>
            </InView>
            {/* lamp + plants */}
            <span aria-hidden="true" className="absolute top-1/3 right-[18%] h-10 w-7 rounded-lg border-[3px] border-cocoa bg-moon shadow-[0_0_40px_16px_rgb(255_217_138/0.35)]" />
            <Plant className="absolute bottom-0 left-[16%]" />
            <Plant className="absolute right-[14%] bottom-0" />
          </div>
          <div className="relative mx-auto h-8 w-[112%] -translate-x-[5%] rounded-md border-[3px] border-cocoa/60 bg-[#3a2014]">
            <span className="absolute -top-5 left-1/2 -translate-x-1/2 rounded-md border-[3px] border-cocoa bg-[repeating-linear-gradient(90deg,#f0b866_0_10px,#e3a24f_10px_20px)] px-8 py-0.5 font-hand text-cocoa">
              welcome home
            </span>
          </div>
          <div data-pup-stop data-say="coming?" data-pose="sit" className="absolute -bottom-16 -left-4 w-28 md:-left-16 md:w-36">
            <Teddy pose="sit" />
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button href={whatsappHref} variant="wa">
            Enquire on WhatsApp
          </Button>
          <Button href="/contact" variant="ghost">
            Visit &amp; contact
          </Button>
        </div>
      </div>
    </section>
  );
}

function Plant({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 110" className={`w-14 md:w-20 ${className}`} aria-hidden="true">
      <circle cx="28" cy="40" r="22" fill="#5f9a55" />
      <circle cx="50" cy="36" r="24" fill="#6fae5f" />
      <path d="M12 62h56l-8 46H20Z" fill="#c0602c" stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}
