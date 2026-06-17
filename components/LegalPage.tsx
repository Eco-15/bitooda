import type { ReactNode } from "react";
import { Container, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";

type LegalPageProps = {
  title: string;
  updated?: string;
  intro?: ReactNode;
  children: ReactNode;
};

export function LegalPage({ title, updated, intro, children }: LegalPageProps) {
  return (
    <section className="pt-40 pb-28">
      <Container className="max-w-[820px]">
        <Reveal>
          <Eyebrow>{updated ? `Legal · Last updated ${updated}` : "Legal"}</Eyebrow>
          <h1 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)]">{title}</h1>
          {intro && <div className="mt-7 text-lg text-muted leading-relaxed">{intro}</div>}
        </Reveal>
        <div className="mt-14 border-t border-line">{children}</div>
      </Container>
    </section>
  );
}

export function LegalSection({
  heading,
  index,
  id,
  children,
}: {
  heading?: string;
  index?: string;
  id?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="py-9 border-b border-line scroll-mt-24">
      {index && <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">{index}</p>}
      {heading && <h2 className={`font-display text-2xl ${index ? "mt-2" : ""}`}>{heading}</h2>}
      <div className={`${heading || index ? "mt-4" : ""} space-y-4 text-muted leading-relaxed`}>
        {children}
      </div>
    </section>
  );
}

export function LegalH3({ children }: { children: ReactNode }) {
  return <h3 className="font-display text-lg text-ink pt-2">{children}</h3>;
}

export function LegalP({ children }: { children: ReactNode }) {
  return <p>{children}</p>;
}

const olMarker = {
  decimal: "list-decimal",
  "lower-alpha": "list-[lower-alpha]",
  "lower-roman": "list-[lower-roman]",
} as const;

export function LegalOL({
  marker = "decimal",
  children,
}: {
  marker?: keyof typeof olMarker;
  children: ReactNode;
}) {
  return <ol className={`${olMarker[marker]} pl-6 mt-2 space-y-2 marker:text-faint`}>{children}</ol>;
}

export function LegalUL({ children }: { children: ReactNode }) {
  return <ul className="list-disc pl-6 mt-2 space-y-2 marker:text-faint">{children}</ul>;
}

export function LegalLI({ children }: { children: ReactNode }) {
  return <li className="pl-1">{children}</li>;
}

export function LegalA({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//i.test(href);
  const rel = external ? { target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <a
      href={href}
      {...rel}
      className="text-ink underline underline-offset-2 decoration-line-strong hover:decoration-ink transition-colors"
    >
      {children}
    </a>
  );
}

// Shared contact footer block used at the bottom of each legal page.
export function LegalContact() {
  return (
    <div className="py-9">
      <p className="font-mono text-xs uppercase tracking-[0.16em] text-faint">Contact</p>
      <p className="mt-3 text-muted">
        <LegalA href="mailto:info@bitooda.io">info@bitooda.io</LegalA>
        <br />
        55 Arch Street, Greenwich, CT 06830
      </p>
    </div>
  );
}
