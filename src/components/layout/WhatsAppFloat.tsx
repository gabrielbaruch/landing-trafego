"use client";

import { whatsappLink } from "@/lib/whatsapp";
import { trackLead } from "@/lib/track";
import { WhatsAppIcon } from "@/components/ui/icons";

export function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackLead("botao_flutuante")}
      aria-label="Conversar no WhatsApp (abre em nova aba)"
      className="fixed bottom-5 right-5 z-50 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span
        className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366]/40"
        aria-hidden="true"
      />
      <WhatsAppIcon className="relative size-7" />
    </a>
  );
}
