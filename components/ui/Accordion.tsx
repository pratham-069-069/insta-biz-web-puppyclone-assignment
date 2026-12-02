"use client";

import { useId, useState, type ReactNode } from "react";
import { ChevronIcon } from "./Icons";

export interface AccordionItem {
  id: string;
  title: ReactNode;
  body: ReactNode;
}

/**
 * Disclosure list: each title is a real <button> with aria-expanded/aria-controls.
 * `renderItem` lets pages restyle the shell (e.g. pinned notes on the FAQ board).
 */
export function Accordion({
  items,
  defaultOpen,
  className,
  itemClassName,
  renderDecor,
}: {
  items: AccordionItem[];
  defaultOpen?: string;
  className?: string;
  itemClassName?: (index: number, open: boolean) => string;
  renderDecor?: (index: number) => ReactNode;
}) {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();

  return (
    <ul className={className}>
      {items.map((item, i) => {
        const isOpen = open === item.id;
        const btnId = `${base}-b-${i}`;
        const panelId = `${base}-p-${i}`;
        return (
          <li key={item.id} className={itemClassName?.(i, isOpen) ?? ""}>
            {renderDecor?.(i)}
            <h3>
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-4 text-left"
              >
                <span className="font-plush text-lg leading-tight font-bold sm:text-xl">{item.title}</span>
                <ChevronIcon
                  className={`size-6 shrink-0 text-rust transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              aria-hidden={!isOpen}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows] duration-[550ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              }`}
            >
              <div className="overflow-hidden">
                <div
                  className={`origin-top pt-3 text-[0.95rem] leading-relaxed text-cocoa-soft transition-[opacity,translate] duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isOpen ? "translate-y-0 opacity-100" : "-translate-y-2 opacity-0"
                  }`}
                >
                  {item.body}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
