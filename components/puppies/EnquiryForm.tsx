"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { PawIcon, WhatsAppIcon } from "@/components/ui/Icons";

const initial: EnquiryState = { status: "idle" };

export function EnquiryForm({
  puppyId,
  defaultMessage,
  whatsappHref,
}: {
  puppyId: string;
  defaultMessage: string;
  whatsappHref: string;
}) {
  const [state, action, pending] = useActionState(submitEnquiry, initial);
  const err = state.errors ?? {};
  const v = state.values ?? {};

  if (state.status === "success") {
    return (
      <div role="status" className="flex h-full flex-col items-start justify-center gap-4 py-6">
        <PawIcon className="size-10 text-rust" />
        <p className="font-plush text-4xl font-black">Message received!</p>
        <p className="max-w-md text-cocoa-soft">
          Thank you — our team will get back to you promptly. For the quickest reply, message us on WhatsApp.
        </p>
        <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
          <WhatsAppIcon className="size-5" /> Message us on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <input type="hidden" name="puppyId" value={puppyId} />
      <input type="hidden" name="source" value="puppy" />
      {/* honeypot */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="enq-website">Website</label>
        <input id="enq-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <Field id="enq-name" label="Your name" required error={err.name}>
        <input
          id="enq-name"
          name="name"
          autoComplete="name"
          required
          defaultValue={v.name}
          aria-invalid={Boolean(err.name)}
          aria-describedby={err.name ? "enq-name-err" : undefined}
          className="field"
        />
      </Field>
      <Field id="enq-phone" label="Phone or WhatsApp" required error={err.phone} hint="With country code, e.g. +971 50 123 4567">
        <input
          id="enq-phone"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          required
          defaultValue={v.phone}
          aria-invalid={Boolean(err.phone)}
          aria-describedby={err.phone ? "enq-phone-err" : "enq-phone-hint"}
          className="field"
        />
      </Field>
      <Field id="enq-email" label="Email" optional error={err.email}>
        <input
          id="enq-email"
          name="email"
          type="email"
          autoComplete="email"
          defaultValue={v.email}
          aria-invalid={Boolean(err.email)}
          aria-describedby={err.email ? "enq-email-err" : undefined}
          className="field"
        />
      </Field>
      <Field id="enq-area" label="Your area" optional error={err.area} hint="e.g. Dubai Marina">
        <input
          id="enq-area"
          name="area"
          autoComplete="address-level2"
          defaultValue={v.area}
          aria-describedby="enq-area-hint"
          className="field"
        />
      </Field>
      <div className="sm:col-span-2">
        <Field id="enq-message" label="Message" optional error={err.message}>
          <textarea
            id="enq-message"
            name="message"
            rows={4}
            defaultValue={v.message ?? defaultMessage}
            aria-invalid={Boolean(err.message)}
            className="field resize-y"
          />
        </Field>
      </div>
      <div className="flex flex-wrap items-center gap-4 sm:col-span-2">
        <button type="submit" className="btn btn-primary" disabled={pending}>
          {pending ? "Sending…" : "Send enquiry"}
        </button>
        {state.status === "error" && (
          <p role="alert" className="text-sm font-semibold text-[#b3261e]">
            {state.message}
          </p>
        )}
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  required,
  optional,
  hint,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
        {required && <span className="text-rust"> *</span>}
        {optional && <span className="font-normal text-cocoa-soft"> (optional)</span>}
      </label>
      {children}
      {error ? (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-semibold text-[#b3261e]">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 text-xs text-cocoa-soft">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
