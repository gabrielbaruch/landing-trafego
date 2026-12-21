import { Check } from "lucide-react";
import { services } from "@/content/services";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Card } from "@/components/ui/Card";
import { IconBadge } from "@/components/ui/IconBadge";

export function Services() {
  return (
    <Section
      id="servicos"
      labelledBy="servicos-title"
      className="bg-surface/30"
    >
      <SectionHeading
        index="02"
        id="servicos-title"
        eyebrow="Serviços"
        title="Tudo o que suas campanhas precisam para performar"
        description="Do planejamento à análise de resultados, cuido de cada etapa para que seu investimento trabalhe com propósito."
      />
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal as="li" key={s.title} delay={i * 80}>
            <Card>
              <div className="flex items-start justify-between">
                <IconBadge icon={s.icon} />
                <span
                  aria-hidden="true"
                  className="font-display text-sm font-medium text-white/20"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 font-display text-xl font-semibold text-white">
                {s.title}
              </h3>
              <p className="mt-3 leading-relaxed text-muted">{s.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-white/85">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2">
                    <Check
                      className="mt-0.5 size-4 shrink-0 text-gold"
                      aria-hidden="true"
                    />
                    {p}
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
