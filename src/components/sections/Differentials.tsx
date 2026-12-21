import { differentials } from "@/content/differentials";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { IconBadge } from "@/components/ui/IconBadge";

export function Differentials() {
  return (
    <Section id="diferenciais" labelledBy="diferenciais-title">
      <SectionHeading
        index="05"
        id="diferenciais-title"
        eyebrow="Diferenciais"
        title="O que você pode esperar ao trabalhar comigo"
      />
      <ul className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {differentials.map((d, i) => (
          <Reveal
            as="li"
            key={d.title}
            delay={(i % 3) * 80}
            className="flex gap-4"
          >
            <IconBadge icon={d.icon} />
            <div>
              <h3 className="font-display text-lg font-semibold text-white">
                {d.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{d.description}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
