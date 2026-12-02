import type { Metadata } from "next";
import Image from "next/image";
import { showroom, site } from "@/data/site";
import { availablePuppies, sexLabel } from "@/lib/puppies";
import { whatsappHref } from "@/lib/whatsapp";
import { LetterForm } from "@/components/contact/LetterForm";
import { FooterWave, Skyline } from "@/components/ui/Decor";
import { PawIcon, WhatsAppIcon } from "@/components/ui/Icons";
import { Teddy } from "@/components/ui/Teddy";

export const metadata: Metadata = {
  title: "Visit & contact",
  description: "Visit TeddyPups in Downtown Dubai or get in touch on WhatsApp, by phone or email.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Visit & contact | TeddyPups U.A.E.", url: "/contact" },
};

export default function ContactPage() {
  const options = availablePuppies.map((p) => ({
    id: p.slug,
    label: p.name ? `${p.name} (${p.breed}, ${sexLabel(p)})` : `${p.breed} (${sexLabel(p)})`,
  }));

  return (
    <>
      <div className="bg-[linear-gradient(#fffdf8,#fbe3b4)]">
        <div className="container-tp pt-12 pb-20 md:pt-20">
          <div className="grid items-end gap-8 lg:grid-cols-2">
            <h1 className="font-plush text-6xl font-black md:text-8xl">Get in touch with us</h1>
            <p className="max-w-lg text-lg leading-relaxed text-cocoa-soft">
              Have questions about our puppies or adoption process? Fill out the form, and our team will get back to you
              promptly. Whether ready to adopt or just seeking info, we&apos;d love to hear from you!
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
                <WhatsAppIcon className="size-5" /> WhatsApp {site.phoneDisplay}
              </a>
              <dl className="mt-8 space-y-5">
                <div>
                  <dt className="font-hand">call us</dt>
                  <dd>
                    <a href={site.phoneHref} className="text-lg text-rust underline underline-offset-4">
                      {site.phoneDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="font-hand">email</dt>
                  <dd>
                    <a href={site.emailHref} className="text-lg text-rust underline underline-offset-4">
                      {site.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <section className="card-ink relative mt-10 overflow-hidden bg-butter" aria-labelledby="visit-title">
                <div aria-hidden="true" className="h-8 border-b-[3px] border-cocoa bg-[repeating-linear-gradient(90deg,#c0602c_0_22px,#fff_22px_44px)]" />
                <div className="relative grid items-end gap-5 p-6 sm:grid-cols-[minmax(0,1fr)_11rem] md:p-8">
                  <Skyline className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-50" />
                  <div className="relative">
                    <h2 id="visit-title" className="font-plush text-3xl font-black">
                      Visit us in Downtown Dubai
                    </h2>
                    <p className="mt-3 text-cocoa-soft">
                      Step into our Downtown Dubai showroom and experience the joy of choosing your puppy face-to-face.
                    </p>
                    <p className="mt-4 flex items-start gap-2 font-medium">
                      <PawIcon className="mt-1 size-4 shrink-0 text-rust" /> {site.address}
                    </p>
                    <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-6 !bg-milk">
                      Open in Google Maps
                    </a>
                  </div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[999px_999px_1rem_1rem] border-[3px] border-cocoa bg-honey-soft sm:aspect-[3/4]">
                    <Image src={showroom[3].src} alt={showroom[3].alt} fill sizes="(min-width: 640px) 176px, 90vw" className="object-cover" />
                  </div>
                </div>
              </section>
            </div>

            <div className="relative lg:col-span-7">
              <LetterForm puppies={options} whatsappHref={whatsappHref} />
              <Teddy pose="sit" className="mt-4 ml-auto w-28" />
            </div>
          </div>
        </div>
      </div>
      <FooterWave from="#fbe3b4" />
    </>
  );
}
