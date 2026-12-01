import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { puppies } from "@/data/puppies";
import { site } from "@/data/site";
import { getPuppy, hasVideo, neighbours, objectPosition, sexLabel } from "@/lib/puppies";
import { puppyLabel, puppyWhatsappLink } from "@/lib/whatsapp";
import { Gallery } from "@/components/puppies/Gallery";
import { EnquiryForm } from "@/components/puppies/EnquiryForm";
import { FooterWave, NumberBadge } from "@/components/ui/Decor";
import { CheckIcon, PawIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";
import { Reveal } from "@/components/motion/Reveal";
import type { Puppy } from "@/data/types";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return puppies.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = getPuppy(slug);
  if (!p) return {};
  const title = p.name ? `${p.name}, ${p.breed} puppy` : `${p.breed} puppy, ${sexLabel(p)}`;
  const description =
    p.status === "gone-home"
      ? `${p.displayName} (${p.breed}, ${sexLabel(p)}) has gone home to a loving family. Looking for a puppy like this? Ask TeddyPups U.A.E.`
      : `Meet ${p.displayName}: ${p.name ? `${p.breed}, ` : ""}${sexLabel(p)}, ${p.age} old, ${p.origin === "local" ? "in Dubai" : "imported"}. Real photos${hasVideo(p) ? " and video" : ""} from TeddyPups U.A.E.`;
  return {
    title,
    description,
    alternates: { canonical: `/puppies/${p.slug}` },
    openGraph: {
      title: `${title} | ${site.name}`,
      description,
      url: `/puppies/${p.slug}`,
      images: [{ url: p.cover.src, width: p.cover.width, height: p.cover.height, alt: p.cover.alt }],
    },
  };
}

const COMES_WITH = [
  "Vaccinated",
  "Dewormed",
  "Verified health certificate from licensed vets",
  "Thoroughly checked before joining your family",
];

const WAY_HOME: Record<Puppy["origin"], { title: string; steps: [string, string][] }> = {
  imported: {
    title: "Coming home from abroad",
    steps: [
      ["Reserve your puppy", "Tell us which puppy has captured your heart."],
      ["Personalized consultation", "We finalize details with you and share updates on your puppy's journey."],
      ["Import and arrival", "We manage health checks, travel arrangements, and documentation."],
      ["Welcome home", "We help your new puppy settle in and ensure a smooth transition into your home."],
    ],
  },
  local: {
    title: "Coming home in Dubai",
    steps: [
      ["Choose your puppy", "Tell us which puppy has captured your heart."],
      ["Meet before you choose", "Visit our Downtown Dubai showroom and spend time bonding."],
      ["Same-day home", "Local puppies are available immediately, so you can go home together."],
      ["Pick-up or delivery", "Collect from us or have your puppy delivered to your door within Dubai."],
    ],
  },
};

export default async function PuppyPage({ params }: Props) {
  const { slug } = await params;
  const p = getPuppy(slug);
  if (!p) notFound();

  const gone = p.status === "gone-home";
  const { prev, next } = neighbours(p);
  const wa = puppyWhatsappLink(p);
  const parentHref = gone ? "/gone-home" : "/puppies";
  const parentLabel = gone ? "Gone home" : "Available puppies";
  const way = WAY_HOME[p.origin];
  let n = 0;

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: site.url },
      { "@type": "ListItem", position: 2, name: parentLabel, item: `${site.url}${parentHref}` },
      { "@type": "ListItem", position: 3, name: p.displayName, item: `${site.url}/puppies/${p.slug}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c") }}
      />
      <article className="bg-[linear-gradient(#f3ece6,#fffdf8_40%)] pt-8 pb-20 md:pt-12">
        <div className="container-tp">
          <nav aria-label="Breadcrumb" className="text-sm">
            <ol className="flex flex-wrap gap-1.5">
              <li>
                <Link href={parentHref} className="text-rust underline underline-offset-2">
                  {parentLabel}
                </Link>
                <span aria-hidden="true"> /</span>
              </li>
              <li aria-current="page">{p.displayName}</li>
            </ol>
          </nav>
          <p className="mt-2 flex items-center gap-2 font-hand text-lg">
            <NumberBadge n={++n} /> {gone ? "the day they went home" : "hello, it's me"}
          </p>

          <div className="mt-5 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
            <div className="lg:col-span-7">
              <Gallery media={p.media} title={p.displayName} />
            </div>

            <div className="space-y-8 lg:col-span-5 lg:pt-10">
              <section className="card-ink relative p-6 md:p-8" aria-labelledby="pup-name">
                <div data-pup-stop="static" className="absolute -top-10 right-6 w-16" aria-hidden="true">
                  <Teddy pose="peek" />
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    gone ? "bg-rust text-milk" : "bg-butter text-rust"
                  }`}
                >
                  <PawIcon className="size-3.5" /> {gone ? "Gone home ♥" : "Available"}
                </span>
                <h1 id="pup-name" className="mt-4 font-plush text-5xl font-black md:text-6xl">
                  {p.displayName}
                </h1>
                <p className="mt-2 text-cocoa-soft">{p.breed}</p>
                {p.description && <p className="mt-3 text-cocoa-soft">{p.description}</p>}
                <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4">
                  <Fact label="Breed" value={p.breed} />
                  <Fact label="Boy or girl" value={p.sex === "boy-girl" ? "Boy & girl" : p.sex === "boy" ? "Boy" : "Girl"} />
                  <Fact label="Age" value={p.age} />
                  <Fact label="Where" value={p.origin === "local" ? "In Dubai" : "Imported for you"} />
                </dl>
                <div className="mt-7 flex flex-col gap-3">
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
                    <WhatsAppIcon className="size-5" />
                    {gone ? "Ask about a puppy like this" : `Ask about ${p.name || "this puppy"} on WhatsApp`}
                  </a>
                  <a href="#enquire" className="btn btn-ghost w-full">
                    Send an enquiry
                  </a>
                </div>
              </section>

              <section className="card-ink tp-passport-page -rotate-1 p-6 md:p-8" aria-labelledby="comes-title">
                <p className="flex items-center gap-2 font-hand text-rust">
                  <NumberBadge n={++n} /> what comes with {p.name || "your puppy"}
                </p>
                <h2 id="comes-title" className="mt-2 font-plush text-2xl font-black">
                  Every Teddy Pup comes
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {COMES_WITH.map((c) => (
                    <li key={c} className="flex items-start gap-3">
                      <CheckIcon className="mt-0.5 size-5 shrink-0 text-rust" /> {c}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          {!gone && (
            <section className="mt-20" aria-labelledby="way-title">
              <p className="flex items-center gap-2 font-hand text-lg text-rust">
                <NumberBadge n={++n} /> the way home
              </p>
              <h2 id="way-title" className="mt-2 font-plush text-4xl font-black md:text-5xl">
                {way.title}
              </h2>
              <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {way.steps.map(([t, b], i) => (
                  <Reveal as="li" key={t} delay={i * 0.1}>
                    <div className="flex items-center gap-3">
                      <span className="grid size-12 shrink-0 place-items-center rounded-full border-[3px] border-cocoa bg-milk font-plush text-xl font-black">
                        {i + 1}
                      </span>
                      {i < way.steps.length - 1 && (
                        <span aria-hidden="true" className="hidden h-0 flex-1 border-t-[3px] border-dotted border-caramel lg:block" />
                      )}
                    </div>
                    <h3 className="mt-4 font-plush text-xl font-black">{t}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-cocoa-soft">{b}</p>
                  </Reveal>
                ))}
              </ol>
            </section>
          )}

          <section
            id="enquire"
            className="card-ink relative mt-20 scroll-mt-28 grid gap-10 p-6 md:p-10 lg:grid-cols-12"
            aria-labelledby="enquire-title"
          >
            <span aria-hidden="true" className="absolute -top-5 right-8 grid size-16 rotate-6 place-items-center rounded-md border-2 border-dashed border-rust bg-butter">
              <PawIcon className="size-7 text-rust" />
            </span>
            <div className="lg:col-span-5">
              <p className="flex items-center gap-2 font-hand text-rust">
                <NumberBadge n={++n} /> dear TeddyPups…
              </p>
              <h2 id="enquire-title" className="mt-2 font-plush text-4xl font-black md:text-5xl">
                {gone ? "Looking for a puppy like this?" : `Ask about ${p.name || p.displayName}`}
              </h2>
              <p className="mt-4 max-w-sm text-cocoa-soft">
                Leave your details and our team will get back to you promptly — or message us on WhatsApp for the
                quickest reply.
              </p>
            </div>
            <div className="relative lg:col-span-7">
              <EnquiryForm
                puppyId={p.slug}
                whatsappHref={wa}
                defaultMessage={`Hi! I'd love to know more about ${puppyLabel(p)}.`}
              />
            </div>
          </section>

          <nav aria-label="More puppies" className="mt-14 grid gap-4 sm:grid-cols-2">
            <PupLink p={prev} dir="Previous pup" />
            <PupLink p={next} dir="Next pup" alignRight />
          </nav>
        </div>
      </article>
      <FooterWave from="#fffdf8" />
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="font-hand text-sm text-cocoa-soft">{label}</dt>
      <dd className="font-medium">{value}</dd>
    </div>
  );
}

function PupLink({ p, dir, alignRight }: { p: Puppy; dir: string; alignRight?: boolean }) {
  return (
    <Link
      href={`/puppies/${p.slug}`}
      className={`group flex items-center gap-5 rounded-[2rem] border-[3px] border-cocoa bg-milk p-4 transition-transform duration-500 hover:-rotate-1 ${
        alignRight ? "sm:flex-row-reverse sm:text-right" : ""
      }`}
    >
      <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-[999px_999px_0.6rem_0.6rem] border-[3px] border-cocoa bg-honey-soft">
        <Image
          src={p.cover.src}
          alt={p.cover.alt}
          fill
          sizes="80px"
          className="object-cover"
          style={{ objectPosition: objectPosition(p.cover.focal) }}
        />
      </span>
      <span>
        <span className="block text-xs text-cocoa-soft">{dir}</span>
        <span className="font-plush text-2xl font-black group-hover:text-rust">{p.displayName}</span>
      </span>
    </Link>
  );
}
