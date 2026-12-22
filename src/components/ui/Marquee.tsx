import type { ReactNode } from "react";

type Props = { children: ReactNode; duration?: number; className?: string; label?: string };

/**
 * Faixa contínua que rola da esquerda para a direita.
 * O conteúdo é duplicado para o loop ficar sem emendas; a cópia é oculta de leitores de tela.
 * Pausa ao passar o mouse e fica parada para quem prefere menos movimento.
 */
export function Marquee({ children, duration = 40, className = "", label }: Props) {
  return (
    <div className={`marquee overflow-hidden ${className}`} role={label ? "region" : undefined} aria-label={label}>
      <div className="marquee-track flex" style={{ ["--marquee-duration" as string]: `${duration}s` }}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
