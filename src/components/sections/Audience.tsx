import { audiences } from "@/content/audience";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";

export function Audience() {
  return (
    <Section id="publico" labelledBy="publico-title">
      <SectionHeading
        index="03"
        id="publico-title"
        eyebrow="Para quem é"
        title="Estratégias adaptadas à realidade de cada negócio"
        description="Cada tipo de negócio tem um desafio diferente. A estratégia certa começa por entender o seu."
      />
      <ul className="grid gap-5 sm:grid-cols-2">
        {audiences.map((a, i) => (
          <Reveal as="li" key={a.title} delay={i * 80}>
            <Card>
              <div className="flex items-center gap-4">
                <IconBadge icon={a.icon} tone="gold" />
                <h3 className="font-display text-xl font-semibold text-white">
                  {a.title}
                </h3>
              </div>
              <dl className="mt-5 space-y-4">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-muted/80">
                    O desafio
                  </dt>
                  <dd className="mt-1 leading-relaxed text-white/85">
                    {a.challenge}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-[0.16em] text-emerald-400">
                    Como ajudo
                  </dt>
                  <dd className="mt-1 leading-relaxed text-white/85">
                    {a.solution}
                  </dd>
                </div>
              </dl>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
