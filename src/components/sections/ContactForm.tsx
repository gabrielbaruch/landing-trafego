"use client";

import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/ui/icons";
import { whatsappLink } from "@/lib/whatsapp";
import { trackLead } from "@/lib/track";

const segments = [
  "Empresa",
  "Negócio local",
  "Prestador de serviços",
  "Profissional liberal",
  "Outro",
];
const budgets = [
  "Ainda não invisto",
  "Até R$ 1.000/mês",
  "R$ 1.000 a R$ 3.000/mês",
  "R$ 3.000 a R$ 10.000/mês",
  "Acima de R$ 10.000/mês",
];

const field =
  "mt-2 block w-full rounded-xl border border-white/10 bg-surface px-4 py-3 text-white placeholder:text-muted/60 transition focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30";
const label = "block text-sm font-medium text-white/90";

/** Formulário sem backend: monta uma mensagem e abre o WhatsApp. */
export function ContactForm() {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("nome") || "").trim();
    if (!name) {
      setError("Informe seu nome para continuar.");
      return;
    }
    setError("");
    const lines = [
      `Olá! Meu nome é ${name}.`,
      data.get("empresa") && `Empresa: ${data.get("empresa")}`,
      `Segmento: ${data.get("segmento")}`,
      `Investimento atual em anúncios: ${data.get("investimento")}`,
      data.get("mensagem") && `Objetivo: ${data.get("mensagem")}`,
      "Gostaria de solicitar um diagnóstico.",
    ].filter(Boolean);
    trackLead("formulario_contato");
    window.open(
      whatsappLink(lines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="space-y-5"
      aria-describedby="form-note"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="nome" className={label}>
            Nome{" "}
            <span className="text-gold" aria-hidden="true">
              *
            </span>
          </label>
          <input
            id="nome"
            name="nome"
            required
            autoComplete="name"
            placeholder="Seu nome"
            aria-invalid={!!error}
            aria-describedby={error ? "nome-erro" : undefined}
            className={field}
          />
          {error && (
            <p
              id="nome-erro"
              role="alert"
              className="mt-2 text-sm text-red-400"
            >
              {error}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="empresa" className={label}>
            Empresa
          </label>
          <input
            id="empresa"
            name="empresa"
            autoComplete="organization"
            placeholder="Nome do negócio"
            className={field}
          />
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="segmento" className={label}>
            Segmento
          </label>
          <select
            id="segmento"
            name="segmento"
            className={field}
            defaultValue={segments[0]}
          >
            {segments.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="investimento" className={label}>
            Investimento em anúncios
          </label>
          <select
            id="investimento"
            name="investimento"
            className={field}
            defaultValue={budgets[0]}
          >
            {budgets.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="mensagem" className={label}>
          Qual o seu principal objetivo?
        </label>
        <textarea
          id="mensagem"
          name="mensagem"
          rows={3}
          placeholder="Ex.: aumentar pedidos de orçamento na minha região"
          className={field}
        />
      </div>
      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-4 font-semibold text-[#04130d] shadow-[0_8px_30px_-8px_rgba(16,185,129,0.6)] transition hover:-translate-y-0.5 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <WhatsAppIcon /> Enviar pelo WhatsApp
      </button>
      <p id="form-note" className="text-center text-xs text-muted">
        Seus dados são usados apenas para este contato e não são armazenados no
        site.
      </p>
    </form>
  );
}
