import { siteConfig } from "@/config/site";

/** Gera um link wa.me com mensagem pré-preenchida. */
export function whatsappLink(message: string = siteConfig.whatsapp.defaultMessage): string {
  const number = siteConfig.whatsapp.number.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
