import { Reveal } from "./Reveal";

type Props = {
  id: string;
  eyebrow: string;
  index?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
};

export function SectionHeading({
  id,
  eyebrow,
  index,
  title,
  description,
  align = "center",
}: Props) {
  const alignment = align === "center" ? "mx-auto text-center" : "";
  return (
    <Reveal className={`mb-12 max-w-2xl sm:mb-16 ${alignment}`}>
      <p
        className={`mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold ${align === "center" ? "justify-center" : ""}`}
      >
        {index && <span className="font-display text-gold/60">{index}</span>}
        {index && <span aria-hidden="true" className="h-px w-8 bg-gold/40" />}
        {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.15]"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  );
}
