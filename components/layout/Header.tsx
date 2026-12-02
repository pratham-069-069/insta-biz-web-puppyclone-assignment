"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";
import { Logo } from "@/components/ui/Decor";
import { PawIcon } from "@/components/ui/Icons";
import { MobileMenu } from "./MobileMenu";

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastY = useRef(0);

  // Hide while scrolling down, reveal on any scroll up.
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - lastY.current;
      if (y < 80) setHidden(false);
      else if (delta > 6) setHidden(true);
      else if (delta < -6) setHidden(false);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        id="site-header"
        className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ${
          hidden && !menuOpen ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <div className="bg-cream">
          <div className="container-tp flex h-16 items-center justify-between gap-4 md:h-20">
            <Logo />
            <nav aria-label="Main" className="hidden md:block">
              <ul className="flex items-center gap-1 lg:gap-2">
                {nav.map((item) => {
                  const active = isActive(pathname, item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={`group relative flex flex-col items-center px-2 py-2 text-[0.95rem] font-medium transition-colors lg:px-3 ${
                          active ? "text-rust" : "text-cocoa hover:text-rust"
                        }`}
                      >
                        {item.label}
                        <PawIcon
                          className={`absolute -bottom-1.5 size-3 transition-[opacity,scale] duration-[450ms] ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                            active ? "scale-100 opacity-100" : "scale-50 opacity-0 group-hover:scale-100 group-hover:opacity-45"
                          }`}
                        />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-wa btn-sm hidden md:inline-flex"
            >
              WhatsApp us
            </a>
            <button
              type="button"
              className="btn btn-ghost btn-sm md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <PawIcon className="size-4" /> Menu
            </button>
          </div>
        </div>
        <svg
          width="100%"
          height="12"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block drop-shadow-[0_2px_1.5px_rgba(42,23,14,0.12)]"
        >
          <defs>
            <pattern id="hdr-scallop" width="44" height="12" patternUnits="userSpaceOnUse">
              <path d="M0 0H44A22 11 0 0 1 0 0Z" fill="#fffdf8" />
            </pattern>
          </defs>
          <rect width="100%" height="12" fill="url(#hdr-scallop)" />
        </svg>
      </header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />
    </>
  );
}
