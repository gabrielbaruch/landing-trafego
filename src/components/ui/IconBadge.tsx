import type { LucideIcon } from "lucide-react";

export function IconBadge({
  icon: Icon,
  tone = "emerald",
}: {
  icon: LucideIcon;
  tone?: "emerald" | "gold";
}) {
  const styles =
    tone === "gold"
      ? "border-gold/30 bg-gold/10 text-gold"
      : "border-emerald-500/30 bg-emerald-500/10 text-emerald-400";
  return (
    <span
      className={`inline-flex size-12 items-center justify-center rounded-xl border ${styles}`}
      aria-hidden="true"
    >
      <Icon className="size-6" strokeWidth={1.75} />
    </span>
  );
}
