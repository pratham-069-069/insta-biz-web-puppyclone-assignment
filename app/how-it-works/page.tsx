import type { Metadata } from "next";
import { whatsappHref } from "@/lib/whatsapp";
import { TwoWaysTabs } from "@/components/how/TwoWaysTabs";
import { Button } from "@/components/ui/Button";
import { FooterWave, Skyline } from "@/components/ui/Decor";
import { ChatIcon, HeartIcon, PlaneIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Meet a local puppy in our Downtown Dubai showroom or reserve a premium teacup breed imported for you — every step, from choosing to coming home.",
  alternates: { canonical: "/how-it-works" },
  openGraph: { title: "How it works | TeddyPups U.A.E.", url: "/how-it-works" },
};

const SECTIONS = [
  { id: "two-ways", label: "Two ways home" },
  { id: "promise", label: "Our premium puppy promise" },
  { id: "delivery", label: "Delivery & collection" },
  { id: "why", label: "Why choose us" },
];

const PROMISE = [
  ["Hand-selected breeders", "We work only with breeders who uphold the highest ethical and health standards."],
  ["Full transparency", "Photos, videos, and health certificates are shared before your puppy travels."],
  ["Safe, stress-free delivery", "We handle every detail of the import process, so your puppy arrives happy, healthy, and ready to love you."],
];

const DELIVERY = [
  ["Take your puppy home the same day", "Local puppies are available immediately — visit, fall in love, and go home together."],
  ["Delivery within Dubai", "Prefer to stay home? We deliver your puppy to your door within Dubai, safely and comfortably."],
  ["Safe international cargo", "We handle all the paperwork and ensure comfortable travel so your puppy arrives happy and stress-free."],
  ["Worldwide delivery", "We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance."],
];

const WHY = [
  { Icon: PlaneIcon, title: "International cargo", body: "We safely deliver puppies to loving homes all around the world. Our trusted international cargo partners ensure your new furry friend travels comfortably and arrives safely, no matter the distance." },
  { Icon: ChatIcon, title: "Support 24/7", body: "Our team is available 24/7 to answer your questions and assist you through every step of the adoption process. From choosing your puppy to post-delivery support — we're just a message away." },
  { Icon: HeartIcon, title: "Health guarantee", body: "All our puppies come with a verified health certificate from licensed vets. We ensure every puppy is vaccinated, dewormed, and thoroughly checked before joining your family." },
];

export default function HowItWorksPage() {
  return (
    <>
      <div className="bg-[linear-gradient(#fffdf8,#fff1d8_35%,#f7d18d)]">
        <header className="container-tp pt-10 md:pt-16">
          <div className="grid items-end gap-6 lg:grid-cols-2">
            <h1 className="font-plush text-6xl font-black md:text-8xl">How it works</h1>
            <p className="max-w-md text-lg leading-relaxed text-cocoa-soft">
              Whether you choose to visit us locally or order a premium breed from overseas, TeddyPups is here to make
              the experience unforgettable.
            </p>
          </div>
          <nav aria-label="On this page" className="mt-8">
            <ol className="flex flex-wrap gap-2.5">
              {SECTIONS.map((s, i) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="chip">
                    {i + 1} {s.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </header>

        <section id="two-ways" className="container-tp scroll-mt-28 pt-20" aria-labelledby="two-ways-title">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="font-hand text-rust">choose your way</p>
              <h2 id="two-ways-title" className="font-plush text-4xl font-black md:text-5xl">
                Two ways home
              </h2>
            </div>
          </div>
          <div className="mt-8">
            <TwoWaysTabs />
          </div>
        </section>

        <section id="promise" className="container-tp scroll-mt-28 pt-24" aria-labelledby="promise-title">
          <div className="card-ink tp-passport-page relative p-8 md:p-12">
            <p className="font-hand text-rust">puppy passport</p>
            <h2 id="promise-title" className="mt-2 max-w-xl font-plush text-5xl font-black md:text-6xl">
              Our premium puppy promise
            </h2>
            <ul className="mt-12 grid gap-10 md:grid-cols-3">
              {PROMISE.map(([t, b], i) => (
                <li key={t} className="text-center">
                  <div
                    className={`mx-auto grid size-36 place-items-center rounded-full border-[3px] border-double px-4 ${
                      ["border-[#b8582c] text-[#b8582c] -rotate-6", "border-[#2f7a55] text-[#2f7a55] rotate-3", "border-[#6b4a36] text-[#6b4a36] -rotate-3"][i]
                    }`}
                  >
                    <h3 className="font-plush text-lg leading-tight font-black">{t}</h3>
                  </div>
                  <p className="mx-auto mt-4 max-w-60 text-sm leading-relaxed text-cocoa-soft">{b}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="delivery" className="container-tp scroll-mt-28 pt-24" aria-labelledby="delivery-title">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <h2 id="delivery-title" className="font-plush text-5xl font-black md:text-6xl">
                Delivery &amp; collection
              </h2>
              <p className="mt-4 max-w-lg text-lg leading-relaxed text-cocoa-soft">
                From a same-day visit in Downtown Dubai to a flight from Korea, every puppy travels comfortably and
                arrives safely.
              </p>
              <dl className="mt-8 grid gap-6 sm:grid-cols-2">
                {DELIVERY.map(([t, b]) => (
                  <div key={t}>
                    <dt className="font-plush text-xl font-black">{t}</dt>
                    <dd className="mt-1.5 text-sm leading-relaxed text-cocoa-soft">{b}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="relative h-64">
              <Skyline className="absolute inset-x-0 bottom-0 h-48 w-full" />
              <svg viewBox="0 0 520 260" className="absolute inset-0 h-full w-full" aria-hidden="true">
                <path d="M20 200C120 20 380 10 500 120" fill="none" stroke="#a3491c" strokeWidth="3" strokeDasharray="4 9" strokeLinecap="round" />
                <circle cx="20" cy="200" r="7" fill="#a3491c" />
                <circle cx="500" cy="120" r="7" fill="#a3491c" />
                <text x="4" y="230" fontSize="16" className="font-hand" fill="#2a170e">Korea</text>
                <text x="470" y="150" fontSize="16" className="font-hand" fill="#2a170e">Dubai</text>
              </svg>
            </div>
          </div>
        </section>

        <section id="why" className="container-tp scroll-mt-28 pt-24 pb-20" aria-labelledby="why-title">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 id="why-title" className="font-plush text-6xl font-black md:text-7xl">
                Why choose us
              </h2>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-cocoa-soft">
                We&apos;re here to help you find a new family member. From the moment you visit our site to the joyful
                day your puppy arrives at your door, we&apos;re with you every step of the way. Our mission is to make
                the entire adoption process smooth, transparent, and full of love.
              </p>
            </div>
            <ul className="space-y-8">
              {WHY.map(({ Icon, title, body }) => (
                <li key={title} className="flex gap-4">
                  <Icon className="mt-1 size-8 shrink-0 text-rust" />
                  <div>
                    <h3 className="font-plush text-2xl font-black">{title}</h3>
                    <p className="mt-1.5 leading-relaxed text-cocoa-soft">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div id="care-title" className="card-ink mt-16 grid items-center gap-8 p-8 md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <h2 className="font-plush text-4xl font-black md:text-5xl">Unique and high quality puppies</h2>
              <p className="mt-4 max-w-2xl leading-relaxed text-cocoa-soft">
                When you choose TeddyPups, you can trust that you&apos;re getting a puppy of the highest quality. We
                also provide guidance and support to new pet owners, offering advice on training, nutrition, and general
                care to ensure a smooth transition for you and your new furry friend.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Button href={whatsappHref} variant="wa">
                  Ask us on WhatsApp
                </Button>
                <Button href="/puppies" variant="ghost">
                  See available puppies
                </Button>
              </div>
            </div>
            <Teddy pose="sit" className="mx-auto w-40" />
          </div>
        </section>
      </div>
      <FooterWave from="#f7d18d" />
    </>
  );
}
