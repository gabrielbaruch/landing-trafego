import { Activity, CircleCheck, TrendingUp } from "lucide-react";

const funnel = [
  { label: "Alcance qualificado", width: "100%" },
  { label: "Cliques no anúncio", width: "72%" },
  { label: "Conversas iniciadas", width: "46%" },
  { label: "Oportunidades", width: "28%" },
];

const tasks = [
  "Públicos revisados",
  "Termos negativados",
  "Novo criativo em teste",
];

/** Painel ilustrativo (sem números) que representa o acompanhamento das campanhas. */
export function HeroPanel() {
  return (
    <div className="relative" aria-hidden="true">
      <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-emerald-500/20 via-transparent to-gold/10 blur-2xl" />
      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-surface/80 shadow-2xl shadow-black/50 backdrop-blur">
        <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3.5">
          <div className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
          </div>
          <span className="text-xs text-muted">Painel de acompanhamento</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
            <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />{" "}
            Ativo
          </span>
        </div>
        <div className="grid gap-5 p-5 sm:p-6">
          <div>
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm font-medium text-white">
                Funil da campanha
              </p>
              <TrendingUp className="size-4 text-gold" />
            </div>
            <ul className="space-y-3">
              {funnel.map((f, i) => (
                <li key={f.label}>
                  <div className="mb-1.5 flex justify-between text-xs text-muted">
                    <span>{f.label}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.05]">
                    <div
                      className="bar-grow h-2 rounded-full bg-gradient-to-r from-emerald-600 to-emerald-400"
                      style={{
                        width: f.width,
                        animationDelay: `${400 + i * 150}ms`,
                      }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-white/[0.06] bg-background/60 p-4">
              <Activity className="size-4 text-emerald-400" />
              <p className="mt-3 text-xs text-muted">Canais</p>
              <p className="mt-0.5 text-sm font-medium text-white">
                Meta · Google
              </p>
            </div>
            <div className="rounded-xl border border-gold/20 bg-gold/[0.05] p-4">
              <CircleCheck className="size-4 text-gold" />
              <p className="mt-3 text-xs text-muted">Próximo relatório</p>
              <p className="mt-0.5 text-sm font-medium text-white">
                Em preparação
              </p>
            </div>
          </div>
          <div className="rounded-xl border border-white/[0.06] bg-background/60 p-4">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.16em] text-muted">
              Otimizações da semana
            </p>
            <ul className="space-y-2">
              {tasks.map((t) => (
                <li
                  key={t}
                  className="flex items-center gap-2 text-sm text-white/85"
                >
                  <CircleCheck className="size-4 text-emerald-400" /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted/70">
        Representação ilustrativa do acompanhamento
      </p>
    </div>
  );
}
