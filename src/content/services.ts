import { Megaphone, Search, MapPin, Compass, Gauge, ChartLine, type LucideIcon } from "lucide-react";

export type Service = { icon: LucideIcon; title: string; description: string; points: string[] };

export const services: Service[] = [
  {
    icon: Megaphone,
    title: "Meta Ads",
    description:
      "Campanhas no Facebook e Instagram para gerar demanda, atrair contatos qualificados e manter sua marca presente para quem já demonstrou interesse.",
    points: ["Segmentação e públicos personalizados", "Remarketing estratégico", "Testes de criativos e ofertas"],
  },
  {
    icon: Search,
    title: "Google Ads",
    description:
      "Presença no momento exato em que o cliente pesquisa pelo que você oferece, com campanhas de pesquisa, Performance Max e anúncios locais.",
    points: ["Pesquisa de palavras-chave", "Anúncios para buscas locais", "Controle de termos irrelevantes"],
  },
  {
    icon: MapPin,
    title: "Google Meu Negócio",
    description:
      "Otimização do Perfil da Empresa no Google para você aparecer no Maps e nas buscas da sua região, com informações completas e mais credibilidade.",
    points: ["Perfil completo e otimizado", "Estratégia de avaliações", "Mais visibilidade no Google Maps"],
  },
  {
    icon: Compass,
    title: "Planejamento estratégico",
    description:
      "Antes de investir, definimos objetivos, público, oferta, canais e orçamento. Cada real investido tem um propósito claro.",
    points: ["Diagnóstico do negócio e concorrência", "Definição de metas e indicadores", "Estrutura de funil"],
  },
  {
    icon: Gauge,
    title: "Otimização contínua",
    description:
      "Campanhas não são configuradas e esquecidas. Ajustes frequentes de lances, públicos, anúncios e páginas para melhorar o custo por resultado.",
    points: ["Testes A/B constantes", "Realocação de verba", "Configuração de conversões"],
  },
  {
    icon: ChartLine,
    title: "Acompanhamento e relatórios",
    description:
      "Você acompanha o que está acontecendo com relatórios claros, reuniões periódicas e indicadores que realmente importam para o seu negócio.",
    points: ["Relatórios objetivos", "Reuniões de alinhamento", "Leitura dos dados em linguagem simples"],
  },
];
