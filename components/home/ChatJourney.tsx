import Image from "next/image";
import Link from "next/link";
import { breedOptions, showroom } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Teddy } from "@/components/ui/Teddy";

const STEPS = [
  {
    title: "Choose your breed",
    body: "Select your preferred breed or tell us what you're looking for. We'll guide you based on availability and your lifestyle.",
  },
  {
    title: "Get photos & details",
    body: "Our team will share real photos, health details, and all necessary information directly on WhatsApp.",
  },
  {
    title: "Secure & safe delivery",
    body: "Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and stress-free.",
  },
];

/**
 * "Your puppy journey": three steps beside a WhatsApp-style phone.
 * Static shows the whole conversation; phase 2 can reveal [data-chat-step]
 * bubbles one by one as each step scrolls into focus.
 */
export function ChatJourney() {
  return (
    <section data-scene="chat" className="tp-scene tp-scene--chat py-20 md:py-28" aria-labelledby="journey-title">
      <div className="container-tp grid items-start gap-14 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 id="journey-title" className="max-w-lg font-plush text-5xl font-black md:text-7xl">
            Your puppy journey
          </h2>
          <p className="mt-4 max-w-lg text-lg leading-relaxed text-cocoa-soft">
            A premium, step-by-step concierge experience. We make adoption simple, secure, and purely joyful.
          </p>
          <ol className="mt-10 space-y-10">
            {STEPS.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-rust font-plush text-xl font-black text-milk">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-plush text-2xl font-black md:text-3xl">{s.title}</h3>
                  <p className="mt-2 max-w-md leading-relaxed text-cocoa-soft">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
          <Button href="/how-it-works" variant="ghost" className="mt-10">
            How it works
          </Button>
        </div>

        <div className="relative mx-auto w-full max-w-sm lg:mr-0">
          <div data-pup-stop data-pose="sit" className="absolute bottom-4 -left-28 hidden w-32 lg:block">
            <Teddy pose="sit" />
          </div>
          <Phone />
        </div>
      </div>
    </section>
  );
}

function Phone() {
  return (
    <div className="relative rotate-2 rounded-[2.6rem] border-[3px] border-cocoa bg-cocoa p-3 shadow-[12px_14px_0_0_rgb(42_23_14/0.18)]">
      <div className="overflow-hidden rounded-[2rem] bg-milk">
        <div className="flex items-center gap-3 border-b-2 border-cocoa/10 bg-milk px-4 py-3">
          <Image src="/brand/logo.png" alt="" width={40} height={40} className="size-10 rounded-full" />
          <div>
            <p className="font-semibold leading-tight">TeddyPups U.A.E.</p>
            <p className="text-xs text-cocoa-soft">online</p>
          </div>
        </div>
        <div className="tp-chatbg space-y-3 px-3 py-4 text-[0.9rem] leading-snug" aria-label="Example WhatsApp conversation">
          <Bubble me>Hi TeddyPups! I&apos;d love to know more about your puppies.</Bubble>
          <Bubble step={1}>
            Select your preferred breed or tell us what you&apos;re looking for. We&apos;ll guide you based on
            availability and your lifestyle.
            <span className="mt-2 flex flex-wrap gap-1.5">
              {breedOptions.map((b) => (
                <Link
                  key={b.slug}
                  href={`/puppies?breed=${b.slug}`}
                  className="rounded-full border-2 border-cocoa bg-butter px-2.5 py-0.5 text-xs font-semibold hover:bg-honey"
                >
                  {b.label}
                </Link>
              ))}
            </span>
          </Bubble>
          <div data-chat-step={2} className="w-[78%] rounded-2xl rounded-tl-sm border-2 border-cocoa/15 bg-white p-1.5">
            <div className="grid grid-cols-2 gap-1.5">
              {showroom.map((s) => (
                <div key={s.src} className="relative aspect-square overflow-hidden rounded-xl">
                  <Image src={s.src} alt={s.alt} fill sizes="120px" className="object-cover" />
                </div>
              ))}
            </div>
          </div>
          <Bubble step={2}>
            Our team will share real photos, health details, and all necessary information directly on WhatsApp.
          </Bubble>
          <Bubble step={3}>
            Once confirmed, we handle everything professionally and ensure your puppy reaches you safely and
            stress-free. 🐾
          </Bubble>
        </div>
        <a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 border-t-2 border-cocoa/10 bg-white px-4 py-3 text-sm"
        >
          Say hello on WhatsApp
          <span className="grid size-9 place-items-center rounded-full bg-wa text-white" aria-hidden="true">
            ➤
          </span>
        </a>
      </div>
    </div>
  );
}

function Bubble({ me, step, children }: { me?: boolean; step?: number; children: React.ReactNode }) {
  return (
    <p
      data-chat-step={step}
      className={`max-w-[82%] rounded-2xl border-2 px-3 py-2 ${
        me
          ? "ml-auto rounded-tr-sm border-cocoa bg-honey"
          : "rounded-tl-sm border-cocoa/15 bg-white"
      }`}
    >
      {children}
    </p>
  );
}
