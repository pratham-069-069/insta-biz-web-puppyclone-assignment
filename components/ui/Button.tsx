import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { WhatsAppIcon } from "./Icons";

type Variant = "primary" | "wa" | "ghost";

const cls = (variant: Variant, size?: "sm", extra?: string) =>
  ["btn", `btn-${variant}`, size === "sm" ? "btn-sm" : "", extra ?? ""].join(" ").trim();

export function Button({
  href,
  variant = "primary",
  size,
  className,
  children,
  external,
  ...rest
}: {
  href: string;
  variant?: Variant;
  size?: "sm";
  className?: string;
  children: ReactNode;
  external?: boolean;
} & Omit<ComponentProps<"a">, "href">) {
  const isExternal = external ?? /^(https?:|mailto:|tel:)/.test(href);
  if (isExternal) {
    return (
      <a
        href={href}
        className={cls(variant, size, className)}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls(variant, size, className)} {...rest}>
      {children}
    </Link>
  );
}

export function WhatsAppButton({
  href,
  children = "Enquire on WhatsApp",
  size,
  className,
  icon = false,
}: {
  href: string;
  children?: ReactNode;
  size?: "sm";
  className?: string;
  icon?: boolean;
}) {
  return (
    <Button href={href} variant="wa" size={size} className={className}>
      {icon && <WhatsAppIcon className="size-5" />}
      {children}
    </Button>
  );
}
