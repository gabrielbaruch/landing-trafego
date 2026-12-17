import { Reveal } from "./Reveal";

type Props = { id: string; eyebrow: string; title: string; description?: string; align?: "center" | "left" };

export function SectionHeading({ id, eyebrow, title, description, align = "center" }: Props) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-16 ${alignment}`}>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">{eyebrow}</p>
      <h2 id={id} className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>}
    </Reveal>
  );
}
