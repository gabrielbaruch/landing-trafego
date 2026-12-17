import { ArrowRight, Check } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";

const highlights = ["Meta Ads e Google Ads", "Relatórios transparentes", "Atendimento direto"];

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden pb-20 pt-32 sm:pb-28 sm:pt-44">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="grid-pattern pointer-events-none absolute inset-0 opacity-40" />
      <Container className="relative">
        <div className="mx-auto max-w-4xl text-center">
          <p className="fade-up inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/[0.07] px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] text-gold">
            <span className="size-1.5 rounded-full bg-gold" aria-hidden="true" />
            Gestão de tráfego pago
          </p>
          <h1
            id="hero-title"
            className="fade-up mt-7 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white [animation-delay:100ms] sm:text-6xl"
          >
            Anúncios com estratégia para atrair{" "}
            <span className="text-gradient">clientes de verdade</span> para o seu negócio
          </h1>
          <p className="fade-up mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted [animation-delay:200ms] sm:text-xl">
            Planejamento, gestão e otimização de campanhas no Meta Ads e Google Ads, com decisões baseadas em
            dados e acompanhamento próximo. Sem fórmulas mágicas, com método.
          </p>
          <div className="fade-up mt-10 flex flex-col justify-center gap-3 [animation-delay:300ms] sm:flex-row">
            <Button href={whatsappLink("Olá! Gostaria de solicitar um diagnóstico gratuito para o meu negócio.")} trackAs="hero">
              Solicitar diagnóstico gratuito
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
            <Button href="#metodologia" variant="secondary">
              Ver como trabalho
            </Button>
          </div>
          <ul className="fade-up mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm text-white/80 [animation-delay:400ms]">
            {highlights.map((h) => (
              <li key={h} className="inline-flex items-center gap-2">
                <Check className="size-4 text-emerald-400" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
