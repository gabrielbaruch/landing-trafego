import { ArrowRight, Check } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroPanel } from "./HeroPanel";

const highlights = [
  "Meta Ads e Google Ads",
  "Relatórios transparentes",
  "Atendimento direto",
];
const platforms = [
  "Meta Ads",
  "Google Ads",
  "Google Meu Negócio",
  "Google Analytics 4",
  "Tag Manager",
];

export function Hero() {
  return (
    <section
      id="inicio"
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-20 pt-28 sm:pb-28 sm:pt-36"
    >
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="grid-pattern pointer-events-none absolute inset-0 opacity-40"
      />
      <Container className="relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="text-center lg:text-left">
            <p className="fade-up inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.07] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold">
              <span
                className="size-1.5 rounded-full bg-gold"
                aria-hidden="true"
              />
              Gestão de tráfego<span className="hidden sm:inline"> · Atendimento exclusivo</span>
            </p>
            <h1
              id="hero-title"
              className="fade-up mt-7 font-serif text-[2.9rem] font-medium leading-[1.02] text-white [animation-delay:100ms] sm:text-7xl lg:text-[5.2rem]"
            >
              Tráfego pago estratégico para negócios que <em className="text-gradient pr-1">exigem excelência</em>
            </h1>
            <p className="fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted [animation-delay:200ms] sm:text-xl lg:mx-0">
              Planejamento, gestão e otimização de campanhas no Meta Ads e
              Google Ads, com decisões baseadas em dados e acompanhamento
              próximo. Sem fórmulas mágicas, com método.
            </p>
            <div className="fade-up mt-10 flex flex-col justify-center gap-3 [animation-delay:300ms] sm:flex-row lg:justify-start">
              <Button
                href={whatsappLink(
                  "Olá! Gostaria de solicitar um diagnóstico gratuito para o meu negócio.",
                )}
                trackAs="hero"
              >
                Solicitar diagnóstico gratuito
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
              <Button href="#metodologia" variant="secondary">
                Ver como trabalho
              </Button>
            </div>
            <ul className="fade-up mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/80 [animation-delay:400ms] lg:justify-start">
              {highlights.map((h) => (
                <li key={h} className="inline-flex items-center gap-2">
                  <Check
                    className="size-4 text-emerald-400"
                    aria-hidden="true"
                  />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="fade-up mx-auto w-full max-w-md [animation-delay:300ms] lg:max-w-none">
            <HeroPanel />
          </div>
        </div>
      </Container>
    </section>
  );
}
