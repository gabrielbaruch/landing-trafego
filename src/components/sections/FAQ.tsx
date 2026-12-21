import { faqs } from "@/content/faq";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";

export function FAQ() {
  return (
    <Section id="faq" labelledBy="faq-title">
      <SectionHeading
        index="07"
        id="faq-title"
        eyebrow="Dúvidas frequentes"
        title="Perguntas que costumo ouvir"
      />
      <Reveal className="mx-auto max-w-3xl">
        <Accordion items={faqs} />
      </Reveal>
    </Section>
  );
}
