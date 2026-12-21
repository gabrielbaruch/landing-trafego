"use client";

import type { ReactNode } from "react";
import { trackLead } from "@/lib/track";

type Props = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  /** Quando definido, registra um evento de lead com este identificador de posição. */
  trackAs?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-base font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const variants = {
  primary:
    "bg-emerald-500 text-[#04130d] shadow-[0_8px_30px_-8px_rgba(16,185,129,0.6)] hover:bg-emerald-400 hover:-translate-y-0.5",
  secondary:
    "border border-white/15 text-white hover:border-gold/60 hover:text-gold",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  trackAs,
}: Props) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={`${base} ${variants[variant]} ${className}`}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={trackAs ? () => trackLead(trackAs) : undefined}
    >
      {children}
      {external && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  );
}
