import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={`h-full rounded-2xl border border-white/[0.08] bg-surface/70 p-6 backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:shadow-[0_10px_40px_-15px_rgba(16,185,129,0.35)] sm:p-7 ${className}`}
    >
      {children}
    </div>
  );
}
