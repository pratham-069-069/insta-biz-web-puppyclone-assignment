import { site } from "@/data/site";
import type { Puppy } from "@/data/types";

/** wa.me link with prefilled text. Defaults to the site-wide greeting. */
export function whatsappLink(text: string = site.whatsappText) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

/** The exact general enquiry link used across the site. */
export const whatsappHref = whatsappLink();

export function puppyLabel(p: Puppy) {
  return p.name ? `${p.name} (${p.breed})` : p.breed;
}

export function puppyWhatsappLink(p: Puppy) {
  const who =
    p.status === "gone-home"
      ? `a puppy like ${p.displayName}`
      : `${puppyLabel(p)}`;
  return whatsappLink(`Hi TeddyPups! I'd love to know more about ${who}.`);
}
