import { Marquee } from "@/components/ui/Marquee";

const items = [
  "Estratégia sob medida",
  "Relatórios transparentes",
  "Atendimento exclusivo",
  "Decisões guiadas por dados",
  "Contas sempre em seu nome",
  "Meta Ads",
  "Google Ads",
  "Google Meu Negócio",
  "Otimização contínua",
];

export function Commitments() {
  return (
    <section aria-label="Compromissos do meu trabalho" className="border-y border-gold/15 bg-[#0b0c0b] py-6">
      <Marquee duration={45}>
        {items.map((item) => (
          <span key={item} className="flex items-center">
            <span className="whitespace-nowrap px-8 font-serif text-2xl italic text-white/80 sm:text-3xl">{item}</span>
            <span aria-hidden="true" className="text-gold">
              ✦
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
