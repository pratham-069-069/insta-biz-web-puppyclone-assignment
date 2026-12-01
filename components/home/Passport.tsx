import { ChatIcon, GlobeIcon, PlaneIcon, PulseHeartIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import { InView, Reveal } from "@/components/motion/Reveal";

const STAMPS = [
  {
    title: "Vet-checked & healthy",
    body: "Every puppy comes vaccinated, dewormed, and with a verified health certificate.",
    Icon: PulseHeartIcon,
    shape: "rounded-full aspect-square border-[3px] border-double",
    tone: "text-[#b8582c] border-[#b8582c]",
    rot: "-rotate-6",
  },
  {
    title: "Korea to Dubai, safely",
    body: "Trusted breeders, safe travel, and premium care from start to finish.",
    Icon: PlaneIcon,
    shape: "rounded-md aspect-[4/3] border-[3px] outline-2 outline-dashed -outline-offset-8",
    tone: "text-[#2f7a55] border-[#2f7a55] outline-[#2f7a55]",
    rot: "rotate-3",
  },
  {
    title: "Support 24/7",
    body: "Always here to help, from choosing your puppy to post-delivery support.",
    Icon: ChatIcon,
    shape: "rounded-[50%] aspect-[3/2] border-[3px]",
    tone: "text-[#6b4a36] border-[#6b4a36]",
    rot: "-rotate-12",
  },
  {
    title: "Trusted by families worldwide",
    body: "Puppies delivered to loving homes all around the world.",
    Icon: GlobeIcon,
    shape: "rounded-full aspect-square border-[5px] border-dotted",
    tone: "text-[#d4883f] border-[#d4883f]",
    rot: "rotate-6",
  },
];

/** "Why families trust TeddyPups": an open puppy passport with four ink stamps. */
export function Passport() {
  return (
    <section data-scene="passport" className="tp-scene tp-scene--passport py-20 md:py-28" aria-labelledby="passport-title">
      <div className="container-tp">
        <div className="relative mx-auto max-w-6xl -rotate-1 rounded-[2.2rem] border-[3px] border-cocoa bg-rust p-2.5 shadow-[10px_12px_0_0_rgb(42_23_14/0.25)] md:p-4">
          <div className="grid overflow-hidden rounded-[1.6rem] border-[3px] border-cocoa md:grid-cols-2">
            <div className="tp-passport-page relative min-h-72 border-b-[3px] border-cocoa p-8 md:border-r-[3px] md:border-b-0 md:p-12">
              <p className="font-hand text-lg text-rust">puppy passport</p>
              <Reveal>
                <h2 id="passport-title" className="mt-3 max-w-sm font-plush text-5xl font-black md:text-6xl">
                  Why families trust TeddyPups
                </h2>
              </Reveal>
              <div data-pup-stop data-say="ooh, a passport!" data-pose="sit" className="absolute right-6 bottom-4 hidden w-32 md:block">
                
                <Teddy pose="sit" />
              </div>
            </div>
            <InView className="tp-passport-page" amount={0.35}>
            <ul className="grid gap-x-6 gap-y-10 p-8 sm:grid-cols-2 md:p-10">
              {STAMPS.map(({ title, body, Icon, shape, tone, rot }, i) => (
                <li key={title} className="flex flex-col items-center text-center">
                  <div
                    className={`tp-stamp grid w-36 place-items-center px-3 mix-blend-multiply ${shape} ${tone} ${rot}`}
                    style={{ "--delay": `${0.15 + i * 0.35}s` } as React.CSSProperties}
                  >
                    <span className="flex flex-col items-center gap-1">
                      <Icon className="size-7" />
                      <h3 className="font-plush text-lg leading-tight font-black">{title}</h3>
                    </span>
                  </div>
                  <p className="mt-4 max-w-56 text-sm leading-relaxed text-cocoa-soft">{body}</p>
                </li>
              ))}
            </ul>
            </InView>
          </div>
        </div>
      </div>
    </section>
  );
}
