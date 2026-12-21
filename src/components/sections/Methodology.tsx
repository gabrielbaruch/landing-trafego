import { steps } from "@/content/methodology";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function Methodology() {
  return (
    <Section
      id="metodologia"
      labelledBy="metodologia-title"
      className="bg-surface/30"
    >
      <SectionHeading
        index="04"
        id="metodologia-title"
        eyebrow="Metodologia"
        title="Um processo claro, do diagnóstico à escala"
        description="Cinco etapas que trazem organização, previsibilidade e segurança para o seu investimento."
      />
      <ol className="relative grid gap-6 lg:grid-cols-5 lg:gap-4">
        <div
          aria-hidden="true"
          className="absolute left-6 top-6 hidden h-px w-[calc(100%-3rem)] bg-gradient-to-r from-gold/0 via-gold/40 to-gold/0 lg:block"
        />
        {steps.map((step, i) => (
          <Reveal
            as="li"
            key={step.title}
            delay={i * 100}
            className="relative flex gap-5 lg:flex-col lg:gap-0"
          >
            <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-background font-display text-lg font-semibold text-gold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="lg:mt-6">
              <h3 className="font-display text-lg font-semibold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {step.description}
              </p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
