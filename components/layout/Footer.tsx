import Image from "next/image";
import Link from "next/link";
import { footerNav, site } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";
import { Sparkles } from "@/components/ui/Decor";
import { Teddy } from "@/components/ui/Teddy";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-night text-milk">
      <Sparkles />
      {/* moon */}
      <div aria-hidden="true" className="tp-float absolute top-14 right-[10%] size-14 rounded-full shadow-[inset_-14px_6px_0_0_#ffe3a8] md:size-16" />
      <div className="container-tp relative grid gap-12 pt-20 pb-14 md:grid-cols-12 md:pt-24">
        <div className="md:col-span-6 md:row-start-1">
          <p className="font-plush text-5xl font-bold text-moon md:text-6xl">Home, at last.</p>
          <p className="mt-5 max-w-md leading-relaxed text-milk/80">{site.about}</p>
        </div>
        {/* Basket: last on phones (where Teddy ends his walk), under the intro on desktop. */}
        <div className="relative order-last w-40 md:order-none md:col-span-6 md:row-start-2 md:-mt-2 md:w-52">
          {/* Empty basket stays; the Teddy inside is a mascot stop (hidden while the walking Teddy is active). */}
          <Teddy pose="basket" empty className="absolute inset-0 h-full w-full" />
          <div data-pup-stop data-act="basket" className="relative">
            <Teddy pose="basket" className="teddy--alive block w-full" label="Teddy, sitting snug in his basket" />
          </div>
        </div>
        <nav aria-label="Footer" className="md:col-span-3 md:row-span-2 md:row-start-1">
          <p className="font-hand text-lg text-honey">Explore</p>
          <ul className="mt-4 space-y-3">
            {footerNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-semibold hover:text-honey">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="md:col-span-3 md:row-span-2 md:row-start-1">
          <p className="font-hand text-lg text-honey">Say hello</p>
          <ul className="mt-4 space-y-3">
            <li>
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="font-semibold hover:text-honey">
                WhatsApp {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.emailHref} className="text-milk/85 hover:text-honey">
                {site.email}
              </a>
            </li>
            <li className="text-milk/85">{site.address}</li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-3">
            {site.social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block rounded-full border-2 border-milk/40 px-4 py-2 text-sm font-semibold hover:border-honey hover:text-honey"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-milk/10">
        <div className="container-tp flex flex-wrap items-center justify-between gap-4 py-6 pb-28 md:pb-6">
          <p className="flex items-center gap-3 text-sm text-milk/70">
            <Image src="/brand/logo.png" alt="" width={36} height={36} className="size-9 rounded-full" />
            © {2026} {site.name}
          </p>
          <p className="font-hand text-honey">{site.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
