import Image from "next/image";
import { Check } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";

const commitments = [
  "Estratégia pensada para o seu modelo de negócio",
  "Comunicação clara, sem jargões desnecessários",
  "Ética e respeito às políticas das plataformas",
  "Foco em resultados mensuráveis e sustentáveis",
];

const pillars = [
  { value: "Estratégia", label: "antes de investir" },
  { value: "Dados", label: "em cada decisão" },
  { value: "Clareza", label: "nos relatórios" },
  { value: "Proximidade", label: "no atendimento" },
];

export function About() {
  return (
    <Section
      id="sobre"
      labelledBy="sobre-title"
      className="border-t border-white/[0.04]"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0b0b0b]">
            <Image
              src="/gabriel-baruch.jpg"
              alt={`${siteConfig.name}, ${siteConfig.role.toLowerCase()}`}
              fill
              sizes="(min-width: 1024px) 448px, 90vw"
              className="object-cover object-top"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent" />
            <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 grid grid-cols-2 gap-3 p-5">
              {pillars.map((p) => (
                <div key={p.value} className="rounded-2xl border border-white/[0.08] bg-background/70 p-3.5 backdrop-blur-md">
                  <p className="font-display text-base font-semibold text-gold">{p.value}</p>
                  <p className="text-xs text-muted">{p.label}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <p className="mb-4 flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-gold">
            <span className="font-display text-gold/60">01</span>
            <span aria-hidden="true" className="h-px w-8 bg-gold/40" />
            Quem sou
          </p>
          <h2
            id="sobre-title"
            className="font-display text-3xl font-semibold leading-tight tracking-tight text-white sm:text-[2.75rem] sm:leading-[1.15]"
          >
            Tráfego pago tratado como investimento, não como aposta
          </h2>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
              Sou {siteConfig.name}, {siteConfig.role.toLowerCase()}. Ajudo
              empresas, negócios locais, prestadores de serviços e profissionais
              liberais a transformar investimento em anúncios em oportunidades
              reais de negócio.
            </p>
            <p>
              Meu trabalho começa entendendo o seu negócio, e não apertando
              botões na plataforma. Cada campanha nasce de um planejamento, é
              acompanhada de perto e evolui a partir do que os dados mostram.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {commitments.map((c) => (
              <li key={c} className="flex gap-3 text-white/90">
                <Check
                  className="mt-0.5 size-5 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <span>{c}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
