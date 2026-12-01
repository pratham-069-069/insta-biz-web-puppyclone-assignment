import type { Puppy } from "@/data/types";

export type OriginFilter = "local" | "imported" | "korean-teacup";
export type SexFilter = "boy" | "girl";

export interface PuppyFilters {
  origin?: OriginFilter;
  breed?: string;
  sex?: SexFilter;
}

const ORIGINS: OriginFilter[] = ["local", "imported", "korean-teacup"];
const SEXES: SexFilter[] = ["boy", "girl"];

type ParamReader = { get(name: string): string | null };

/** Reads filters from URL search params, ignoring anything unknown. */
export function parseFilters(params: ParamReader): PuppyFilters {
  const origin = params.get("origin");
  const breed = params.get("breed");
  const sex = params.get("sex");
  return {
    origin: ORIGINS.includes(origin as OriginFilter) ? (origin as OriginFilter) : undefined,
    breed: breed && /^[a-z-]{2,30}$/.test(breed) ? breed : undefined,
    sex: SEXES.includes(sex as SexFilter) ? (sex as SexFilter) : undefined,
  };
}

export function filtersToQuery(f: PuppyFilters) {
  const q = new URLSearchParams();
  if (f.origin) q.set("origin", f.origin);
  if (f.breed) q.set("breed", f.breed);
  if (f.sex) q.set("sex", f.sex);
  const s = q.toString();
  return s ? `?${s}` : "";
}

export function matches(p: Puppy, f: PuppyFilters) {
  if (f.origin === "korean-teacup" && !p.koreanTeacup) return false;
  if ((f.origin === "local" || f.origin === "imported") && p.origin !== f.origin) return false;
  if (f.breed && !p.breeds.includes(f.breed)) return false;
  if (f.sex && p.sex !== f.sex && p.sex !== "boy-girl") return false;
  return true;
}

export function applyFilters(list: Puppy[], f: PuppyFilters) {
  return list.filter((p) => matches(p, f));
}

export function hasFilters(f: PuppyFilters) {
  return Boolean(f.origin || f.breed || f.sex);
}
