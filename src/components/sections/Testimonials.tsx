import { Star } from "lucide-react";
import { testimonials } from "@/content/testimonials";
import { Container } from "@/components/ui/Container";
import { Marquee } from "@/components/ui/Marquee";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Carrossel de depoimentos reais. Não renderiza nada enquanto não houver depoimentos cadastrados. */
export function Testimonials() {
  if (testimonials.length === 0) return null;
  return (
    <section id="depoimentos" aria-labelledby="depoimentos-title" className="scroll-mt-20 py-20 sm:py-28">
      <Container>
        <SectionHeading id="depoimentos-title" eyebrow="Depoimentos" title="O que dizem os clientes" />
      </Container>
      <Marquee duration={60} label="Depoimentos de clientes">
        {testimonials.map((t) => (
          <figure key={t.name} className="mx-3 w-[340px] shrink-0 rounded-2xl border border-gold/15 bg-surface/80 p-7">
            <div className="flex gap-1 text-gold" role="img" aria-label={`Avaliação ${t.rating} de 5`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" aria-hidden="true" />
              ))}
            </div>
            <blockquote className="mt-4 font-serif text-xl leading-snug text-white/90">“{t.text}”</blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="block font-medium text-white">{t.name}</span>
              <span className="text-muted">{t.role}</span>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  );
}
