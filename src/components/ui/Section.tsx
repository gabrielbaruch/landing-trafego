import type { ReactNode } from "react";
import { Container } from "./Container";

type Props = {
  id: string;
  children: ReactNode;
  className?: string;
  labelledBy?: string;
};

export function Section({ id, children, className = "", labelledBy }: Props) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={`scroll-mt-20 py-20 sm:py-28 ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
