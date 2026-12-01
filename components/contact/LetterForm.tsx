"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { PawIcon } from "@/components/ui/Icons";

const initial: EnquiryState = { status: "idle" };

const blank =
  "mx-1 inline-block border-0 border-b-2 border-dashed border-cocoa/50 bg-transparent px-1 py-0.5 font-hand text-rust placeholder:text-cocoa/40 focus:border-rust focus:outline-none aria-[invalid=true]:border-[#b3261e]";

/** "Dear TeddyPups, my name is ___ …": the contact form written as a letter. */
export function LetterForm({
  puppies,
  whatsappHref,
}: {
  puppies: { id: string; label: string }[];
  whatsappHref: string;
}) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const err = state.errors ?? {};
  const v = state.values ?? {};
  const errorList = Object.values(err).filter(Boolean);

  return (
    <div className="relative rounded-[1.75rem] border-[3px] border-cocoa bg-milk p-6 shadow-[8px_10px_0_0_rgb(42_23_14/0.12)] sm:p-10">
      <span aria-hidden="true" className="absolute top-8 bottom-8 left-5 hidden w-px bg-[#e8b8a0] sm:block" />
      <span aria-hidden="true" className="absolute -top-5 right-8 grid size-16 rotate-6 place-items-center rounded-md border-2 border-dashed border-rust bg-butter">
        <PawIcon className="size-7 text-rust" />
      </span>

      {state.status === "success" ? (
        <div role="status" className="py-10">
          <p className="font-hand text-3xl text-rust">Letter posted!</p>
          <p className="mt-3 max-w-md text-cocoa-soft">
            Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.
          </p>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-6">
            Message us on WhatsApp
          </a>
        </div>
      ) : (
        <form action={action} noValidate>
          <input type="hidden" name="source" value="contact" />
          <p className="font-hand text-3xl text-rust">Dear TeddyPups,</p>
          <div className="mt-6 text-lg leading-[2.6]">
            my name is
            <label className="sr-only" htmlFor="l-name">Your name (required)</label>
            <input
              id="l-name"
              name="name"
              required
              autoComplete="name"
              defaultValue={v.name}
              aria-invalid={Boolean(err.name)}
              className={`${blank} w-44`}
            />
            , and you can reach me on
            <label className="sr-only" htmlFor="l-phone">Phone or WhatsApp with country code (required)</label>
            <input
              id="l-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="+971 50 123 4567"
              defaultValue={v.phone}
              aria-invalid={Boolean(err.phone)}
              className={`${blank} w-44`}
            />
            or by email at
            <label className="sr-only" htmlFor="l-email">Email (optional)</label>
            <input
              id="l-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="optional"
              defaultValue={v.email}
              aria-invalid={Boolean(err.email)}
              className={`${blank} w-56`}
            />
            . I live in
            <label className="sr-only" htmlFor="l-area">Your area (optional)</label>
            <input
              id="l-area"
              name="area"
              autoComplete="address-level2"
              placeholder="e.g. Dubai Marina"
              defaultValue={v.area}
              className={`${blank} w-40`}
            />
            , and I&apos;m curious about
            <label className="sr-only" htmlFor="l-puppy">Puppy you&apos;re interested in (optional)</label>
            <select id="l-puppy" name="puppyId" defaultValue={v.puppyId ?? ""} className={`${blank} max-w-full cursor-pointer`}>
              <option value="">any puppy (not sure yet)</option>
              {puppies.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
            .
          </div>
          <label className="sr-only" htmlFor="l-message">Your message (optional)</label>
          <textarea
            id="l-message"
            name="message"
            rows={4}
            placeholder="Anything else you'd like to tell us…"
            defaultValue={v.message}
            className="mt-6 w-full resize-y border-0 bg-[repeating-linear-gradient(transparent_0_34px,rgb(42_23_14/0.18)_34px_36px)] font-hand text-lg leading-[36px] text-rust placeholder:text-cocoa/40 focus:outline-none"
          />
          {/* honeypot */}
          <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor="l-website">Website</label>
            <input id="l-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>

          {errorList.length > 0 && (
            <ul role="alert" className="mt-4 space-y-1 text-sm font-semibold text-[#b3261e]">
              {errorList.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          )}

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <p className="font-hand text-lg">with love, a future puppy parent</p>
            <button type="submit" disabled={pending} className="btn btn-primary">
              {pending ? "Posting…" : "Post my letter"}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
