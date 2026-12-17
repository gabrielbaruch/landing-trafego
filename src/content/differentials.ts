import { ChartBar, MessageCircle, FileText, Target, ShieldCheck, Clock, type LucideIcon } from "lucide-react";

export type Differential = { icon: LucideIcon; title: string; description: string };

export const differentials: Differential[] = [
  { icon: ChartBar, title: "Decisões guiadas por dados", description: "Cada ajuste é baseado em métricas reais, não em achismo ou tendências passageiras." },
  { icon: MessageCircle, title: "Comunicação direta", description: "Você fala com quem gerencia suas campanhas, sem intermediários e sem respostas genéricas." },
  { icon: FileText, title: "Relatórios claros", description: "Números apresentados de forma simples, com contexto e próximos passos definidos." },
  { icon: Target, title: "Foco no seu negócio", description: "O objetivo são clientes e oportunidades reais, não curtidas ou métricas de vaidade." },
  { icon: ShieldCheck, title: "Transparência total", description: "As contas de anúncio são suas. Você tem acesso a tudo, o tempo todo." },
  { icon: Clock, title: "Acompanhamento próximo", description: "Número limitado de clientes para garantir atenção dedicada a cada projeto." },
];
