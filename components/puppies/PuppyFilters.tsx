"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useMemo } from "react";
import { breedOptions } from "@/data/site";
import { applyFilters, filtersToQuery, hasFilters, parseFilters, type PuppyFilters } from "@/lib/filters";
import { Chip } from "@/components/ui/Chip";
import type { Puppy } from "@/data/types";
import { PuppyCard } from "./PuppyCard";
import { Reveal } from "@/components/motion/Reveal";

/**
 * Filter chips + results. State lives in the URL (?origin=&breed=&sex=) so a
 * filtered view can be shared and survives reloads; router.replace keeps the
 * history clean while toggling.
 */
export function PuppyFiltersBoard({ puppies }: { puppies: Puppy[] }) {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const filters = useMemo(() => parseFilters(params), [params]);
  const results = useMemo(() => applyFilters(puppies, filters), [puppies, filters]);
  const hasLocal = puppies.some((p) => p.origin === "local");

  const set = (patch: Partial<PuppyFilters>) => {
    const next = { ...filters, ...patch };
    router.replace(`${pathname}${filtersToQuery(next)}`, { scroll: false });
  };
  const toggle = <K extends keyof PuppyFilters>(key: K, value: PuppyFilters[K]) =>
    set({ [key]: filters[key] === value ? undefined : value } as Partial<PuppyFilters>);

  const whereOptions: { value: PuppyFilters["origin"]; label: string }[] = [
    { value: undefined, label: "Everywhere" },
    ...(hasLocal || filters.origin === "local" ? [{ value: "local" as const, label: "In Dubai" }] : []),
    { value: "imported", label: "Imported" },
    { value: "korean-teacup", label: "Korean Teacup" },
  ];

  return (
    <>
      <div className="relative mt-10 rounded-[1.75rem] border-[3px] border-cocoa bg-milk p-5 shadow-[var(--shadow-card)] md:p-7">
        <span aria-hidden="true" className="absolute -top-3 left-8 h-6 w-24 -rotate-3 bg-honey/60" />
        <div className="space-y-4">
          <FilterRow label="where">
            {whereOptions.map((o) => (
              <Chip
                key={o.label}
                pressed={filters.origin === o.value}
                onClick={() => set({ origin: o.value })}
              >
                {o.label}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="breed">
            {breedOptions.map((b) => (
              <Chip key={b.slug} pressed={filters.breed === b.slug} onClick={() => toggle("breed", b.slug)}>
                {b.label}
              </Chip>
            ))}
          </FilterRow>
          <FilterRow label="boy or girl">
            <Chip pressed={filters.sex === "boy"} onClick={() => toggle("sex", "boy")}>
              Boys
            </Chip>
            <Chip pressed={filters.sex === "girl"} onClick={() => toggle("sex", "girl")}>
              Girls
            </Chip>
            {hasFilters(filters) && (
              <button
                type="button"
                onClick={() => router.replace(pathname, { scroll: false })}
                className="ml-1 text-sm font-semibold text-rust underline underline-offset-4"
              >
                Clear filters
              </button>
            )}
          </FilterRow>
        </div>
      </div>

      <p className="mt-10 font-hand text-lg" role="status" aria-live="polite">
        {results.length === 0
          ? "No puppies match — yet"
          : `${results.length} ${results.length === 1 ? "puppy" : "puppies"} looking for a home`}
      </p>

      {results.length > 0 ? (
        <ul className="mt-8 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {results.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 0.06}>
              <PuppyCard puppy={p} index={i} />
            </Reveal>
          ))}
        </ul>
      ) : (
        <div className="mt-8 rounded-[1.75rem] border-[3px] border-dashed border-cocoa/50 p-10 text-center">
          <p className="font-plush text-3xl font-black">Nobody here right now</p>
          <p className="mx-auto mt-3 max-w-md text-cocoa-soft">
            New puppies arrive all the time. Clear the filters, or tell us what you&apos;re looking for on WhatsApp and
            we&apos;ll find your match.
          </p>
          <button type="button" className="btn btn-primary mt-6" onClick={() => router.replace(pathname, { scroll: false })}>
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4" role="group" aria-label={label}>
      <span className="w-24 shrink-0 font-hand text-cocoa-soft">{label}</span>
      <div className="flex flex-wrap items-center gap-2.5">{children}</div>
    </div>
  );
}
