/**
 * Configuração central do site. Edite aqui nome, contatos e redes sociais.
 * Valores sensíveis ao ambiente vêm de variáveis NEXT_PUBLIC_* (ver .env.example).
 */
const vercelUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : undefined;

export const siteConfig = {
  name: "Gabriel Baruch",
  brand: "Gabriel Baruch | Gestão de Tráfego",
  role: "Gestor de Tráfego Pago",
  title: "Gestor de Tráfego Pago | Meta Ads e Google Ads com estratégia",
  description:
    "Gestão profissional de tráfego pago em Meta Ads e Google Ads para empresas, negócios locais, prestadores de serviços e profissionais liberais. Estratégia, dados e acompanhamento próximo.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || vercelUrl || "http://localhost:3000").replace(/\/$/, ""),
  locale: "pt_BR",
  region: "Atendimento online em todo o Brasil",
  /** Deixe vazio ("") para ocultar o e-mail do site. */
  email: "" as string,
  whatsapp: {
    number: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "5500000000000",
    defaultMessage:
      "Olá! Vim pelo site e gostaria de conversar sobre gestão de tráfego pago para o meu negócio.",
  },
  /** Deixe vazio ("") para ocultar o ícone da rede social. */
  social: {
    instagram: "https://www.instagram.com/ogabrielbaruch/" as string,
    linkedin: "" as string,
  },
  analytics: {
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID || "",
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID || "",
  },
  nav: [
    { label: "Sobre", href: "#sobre" },
    { label: "Serviços", href: "#servicos" },
    { label: "Metodologia", href: "#metodologia" },
    { label: "Diferenciais", href: "#diferenciais" },
    { label: "FAQ", href: "#faq" },
  ],
} as const;
