import Image from "next/image";
import { showroom } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { PawTrail, Skyline } from "@/components/ui/Decor";
import { Teddy } from "@/components/ui/Teddy";

/** "Two ways to meet your puppy": a signpost splitting local vs imported. */
export function Paths() {
  return (
    <section data-scene="paths" className="tp-scene tp-scene--paths overflow-hidden py-20 md:py-28" aria-labelledby="paths-title">
      <div className="container-tp">
        <h2 id="paths-title" className="mx-auto max-w-3xl text-center font-plush text-5xl font-black md:text-7xl">
          Two ways to meet your puppy
        </h2>

        {/* signpost boards */}
        <div className="relative mx-auto mt-10 flex max-w-2xl justify-center" aria-hidden="true">
          <div className="relative z-10 flex flex-col items-center gap-3 sm:flex-row sm:gap-1">
            <Board dir="left">Puppies in Dubai</Board>
            <Board dir="right">Imported for you</Board>
          </div>
        </div>

        <div className="relative mt-12 grid gap-16 md:mt-16 md:grid-cols-2 md:gap-24">
          <div
            aria-hidden="true"
            className="absolute -top-20 bottom-10 left-1/2 hidden w-5 -translate-x-1/2 rounded-b border-[3px] border-cocoa bg-caramel md:block"
          />
          <PawTrail className="inset-y-0 left-[38%] hidden w-24 md:block" />
          {/* Local */}
          <div className="md:text-right">
            <h3 className="sr-only">Puppies in Dubai</h3>
            <div className="relative mx-auto h-56 max-w-md md:mr-0">
              <Skyline className="absolute inset-x-0 bottom-0 h-40 w-full" />
              <figure className="absolute bottom-3 left-[12%] w-40">
                <div className="h-5 rounded-t-md border-[3px] border-cocoa bg-[repeating-linear-gradient(90deg,#c0602c_0_14px,#fff_14px_28px)]" />
                <div className="relative mx-2 aspect-[4/4.2] overflow-hidden border-[3px] border-t-0 border-cocoa">
                  <Image src={showroom[0].src} alt={showroom[0].alt} fill sizes="160px" className="object-cover" />
                </div>
                <figcaption className="mt-1 text-center font-hand text-sm">In our showroom</figcaption>
              </figure>
            </div>
            <p className="mt-6 text-lg leading-relaxed text-cocoa-soft md:ml-auto md:max-w-md">
              See them, love them, take them home. Come meet our locally available puppies before you decide.
            </p>
            <Button href="/puppies?origin=local" className="mt-6">
              Meet local puppies
            </Button>
          </div>

          {/* Imported */}
          <div>
            <h3 className="sr-only">Imported for you</h3>
            <div className="relative h-56 max-w-md">
              <svg viewBox="0 0 420 220" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M40 190C90 70 230 40 360 70" fill="none" stroke="#a3491c" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
                <circle cx="40" cy="190" r="7" fill="#a3491c" />
                <circle cx="372" cy="96" r="7" fill="#a3491c" />
                <text x="20" y="215" className="font-hand" fontSize="16" fill="#2a170e">Korea</text>
                <text x="350" y="125" className="font-hand" fontSize="16" fill="#2a170e">Dubai</text>
                {/* plane */}
                <g transform="translate(300 20) rotate(20)">
                  <path d="M10 18 0 -8h14l20 26Z" fill="#c0602c" stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
                  <path d="M40 34 30 66H16l6-32Z" fill="#a3491c" stroke="#2a170e" strokeWidth="3" strokeLinejoin="round" />
                  <ellipse cx="40" cy="28" rx="52" ry="18" fill="#fffdf8" stroke="#2a170e" strokeWidth="3.5" />
                  <circle cx="52" cy="28" r="11" fill="#d58a3c" stroke="#2a170e" strokeWidth="3" />
                </g>
              </svg>
            </div>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cocoa-soft">
              Exclusive Korean teacup puppies, delivered. Order from the world&apos;s most reputable breeders and let
              us handle the import.
            </p>
            <Button href="/puppies?origin=imported" className="mt-6">
              See imported puppies
            </Button>
          </div>
        </div>
        <div data-pup-stop data-pose="sit" className="mx-auto mt-12 w-36 md:mt-16">
          <Teddy pose="sit" />
        </div>
      </div>
    </section>
  );
}

function Board({ dir, children }: { dir: "left" | "right"; children: React.ReactNode }) {
  const clip =
    dir === "left"
      ? "polygon(8% 0,100% 0,100% 100%,8% 100%,0 50%)"
      : "polygon(0 0,92% 0,100% 50%,92% 100%,0 100%)";
  return (
    <span className={`relative inline-block ${dir === "left" ? "-rotate-2" : "rotate-1"}`}>
      <span className="absolute inset-0 translate-y-1 bg-cocoa" style={{ clipPath: clip }} />
      <span
        className="relative block bg-[linear-gradient(#e6a35a,#d18a40)] px-10 py-3 font-plush text-2xl font-black whitespace-nowrap md:text-3xl"
        style={{ clipPath: clip }}
      >
        {children}
      </span>
    </span>
  );
}
