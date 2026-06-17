import type { ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`mx-auto max-w-[1240px] px-6 ${className}`}>{children}</div>;
}

type SectionProps = {
  children: ReactNode;
  alt?: boolean;
  id?: string;
  className?: string;
};

export function Section({ children, alt = false, id, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      className={`py-[var(--spacing-section)] ${alt ? "bg-panel" : "bg-paper"} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}
