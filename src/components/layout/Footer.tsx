import { Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { Container } from "@/components/ui/Container";
import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from "@/components/ui/icons";
import { Logo } from "./Logo";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const linkClass =
    "inline-flex items-center gap-2 text-muted transition hover:text-white";
  return (
    <footer className="border-t border-white/[0.06] bg-[#070b09] pb-24 pt-16 sm:pb-10">
      <Container>
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted">
              Gestão de tráfego pago com estratégia, transparência e
              acompanhamento próximo para empresas que querem crescer com
              consistência.
            </p>
          </div>
          <nav aria-label="Links do rodapé">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Navegação
            </h2>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-gold">
              Contato
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <WhatsAppIcon className="size-4" /> WhatsApp
                </a>
              </li>
              {siteConfig.email && (
                <li>
                  <a href={`mailto:${siteConfig.email}`} className={linkClass}>
                    <Mail className="size-4" aria-hidden="true" />{" "}
                    {siteConfig.email}
                  </a>
                </li>
              )}
              <li className="inline-flex items-center gap-2 text-muted">
                <MapPin className="size-4" aria-hidden="true" />{" "}
                {siteConfig.region}
              </li>
            </ul>
            <div className="mt-5 flex gap-3">
              {siteConfig.social.instagram && (
                <a
                  href={siteConfig.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (abre em nova aba)"
                  className="rounded-lg border border-white/10 p-2.5 text-muted transition hover:border-gold/50 hover:text-gold"
                >
                  <InstagramIcon />
                </a>
              )}
              {siteConfig.social.linkedin && (
                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (abre em nova aba)"
                  className="rounded-lg border border-white/10 p-2.5 text-muted transition hover:border-gold/50 hover:text-gold"
                >
                  <LinkedInIcon />
                </a>
              )}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.06] pt-6 text-xs text-muted/80 sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p>
            Meta Ads e Google Ads são marcas de seus respectivos proprietários.
            Resultados variam conforme mercado, oferta e investimento.
          </p>
        </div>
      </Container>
    </footer>
  );
}
