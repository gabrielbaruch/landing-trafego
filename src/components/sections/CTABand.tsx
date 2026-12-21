import { ArrowRight } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/** Faixa de chamada intermediária, para quem já se convenceu no meio da página. */
export function CTABand() {
  return (
    <section aria-labelledby="cta-band-title" className="py-6">
      <Container>
        <Reveal className="relative overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-[#0d2a1f] via-surface to-[#1a170c] px-6 py-12 sm:px-12">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-20 size-72 rounded-full bg-emerald-500/15 blur-3xl"
          />
          <div className="relative flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <h2
                id="cta-band-title"
                className="font-display text-2xl font-semibold leading-snug text-white sm:text-3xl"
              >
                Quer saber se o tráfego pago faz sentido para o seu negócio
                agora?
              </h2>
              <p className="mt-3 text-muted">
                Uma conversa rápida já mostra onde estão as melhores
                oportunidades. Sem compromisso.
              </p>
            </div>
            <Button
              href={whatsappLink()}
              trackAs="faixa_meio"
              className="shrink-0"
            >
              Conversar agora{" "}
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
