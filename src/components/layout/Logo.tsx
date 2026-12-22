import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <a
      href="#inicio"
      className="group flex items-center gap-2.5"
      aria-label={`${siteConfig.name}, voltar ao início`}
    >
      <span
        aria-hidden="true"
        className="flex size-9 items-center justify-center btn-gold rounded-lg font-serif text-lg font-semibold"
      >
        {siteConfig.name
          .split(" ")
          .map((p) => p[0])
          .slice(0, 2)
          .join("")}
      </span>
      <span className="leading-tight">
        <span className="block font-display text-base font-semibold text-white">
          {siteConfig.name}
        </span>
        <span className="block text-[11px] uppercase tracking-[0.18em] text-gold">
          {siteConfig.role}
        </span>
      </span>
    </a>
  );
}
