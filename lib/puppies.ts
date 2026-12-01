import { puppies } from "@/data/puppies";
import type { Puppy } from "@/data/types";

export const availablePuppies = puppies.filter((p) => p.status === "available");
export const goneHomePuppies = puppies.filter((p) => p.status === "gone-home");

export function getPuppy(slug: string) {
  return puppies.find((p) => p.slug === slug);
}

/** Previous/next puppy within the same list (available or gone home), wrapping around. */
export function neighbours(p: Puppy) {
  const list = p.status === "available" ? availablePuppies : goneHomePuppies;
  const i = list.findIndex((x) => x.slug === p.slug);
  return {
    prev: list[(i - 1 + list.length) % list.length],
    next: list[(i + 1) % list.length],
  };
}

export const sexLabel = (p: Puppy) =>
  p.sex === "boy" ? "boy" : p.sex === "girl" ? "girl" : "boy & girl";

export const hasVideo = (p: Puppy) => p.media.some((m) => m.kind === "video");

/** "Maltipoo · boy · 3 months" (breed only shown when the title is a pet name). */
export function metaParts(p: Puppy) {
  return [p.name ? p.breed : null, sexLabel(p), p.age].filter(Boolean) as string[];
}

export const objectPosition = (focal: [number, number]) =>
  `${(focal[0] * 100).toFixed(1)}% ${(focal[1] * 100).toFixed(1)}%`;
