"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { nav, site } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";
import { CloseIcon, PawIcon } from "@/components/ui/Icons";

/** Slide-in drawer shown below md. Closes on Esc, backdrop click, or navigation. */
export function MobileMenu({
  open,
  onClose,
  pathname,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastPath = useRef(pathname);

  useEffect(() => {
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 md:hidden ${open ? "" : "pointer-events-none"}`}
      aria-hidden={!open}
      inert={!open}
    >
      <div
        className={`absolute inset-0 bg-cocoa/50 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={onClose}
      />
      <div
        id="mobile-menu"
        data-open={open ? "true" : "false"}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 right-0 flex w-[min(88vw,22rem)] flex-col border-l-[3px] border-cocoa bg-cream bg-paper px-6 pt-5 pb-8 transition-transform duration-300 ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between">
          <p className="font-hand text-lg text-rust">where to, friend?</p>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="grid size-11 place-items-center rounded-full border-2 border-cocoa"
            aria-label="Close"
          >
            <CloseIcon className="size-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="mt-6">
          <ul className="space-y-1">
            {nav.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    className={`flex items-center justify-between rounded-2xl px-3 py-3 font-plush text-2xl font-bold ${
                      active ? "bg-butter text-rust" : "text-cocoa"
                    }`}
                  >
                    {item.label}
                    {active && <PawIcon className="size-5" />}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="mt-auto space-y-3 pt-6">
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa w-full">
            WhatsApp us
          </a>
          <a href={site.phoneHref} className="btn btn-ghost w-full">
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </div>
  );
}
