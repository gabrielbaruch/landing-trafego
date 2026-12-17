import { Building2, Store, Wrench, Stethoscope, type LucideIcon } from "lucide-react";

export type Audience = { icon: LucideIcon; title: string; challenge: string; solution: string };

export const audiences: Audience[] = [
  {
    icon: Building2,
    title: "Empresas",
    challenge: "Investem em anúncios, mas não sabem exatamente o que está trazendo retorno.",
    solution: "Estrutura de campanhas mensurável, com rastreamento de conversões e metas por canal.",
  },
  {
    icon: Store,
    title: "Negócios locais",
    challenge: "Precisam ser encontrados por quem está perto e pronto para comprar.",
    solution: "Anúncios geolocalizados, buscas locais e campanhas para visitas, ligações e mensagens.",
  },
  {
    icon: Wrench,
    title: "Prestadores de serviços",
    challenge: "Dependem de indicação e sofrem com a falta de previsibilidade na agenda.",
    solution: "Fluxo constante de pedidos de orçamento, com filtros para atrair contatos mais qualificados.",
  },
  {
    icon: Stethoscope,
    title: "Profissionais liberais",
    challenge: "Médicos, advogados, psicólogos e consultores precisam de autoridade e respeito às normas.",
    solution: "Comunicação ética, alinhada às regras dos conselhos de classe, com foco em posicionamento.",
  },
];
