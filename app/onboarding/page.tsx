import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Container, Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { INQUIRE } from "@/lib/content";

export const metadata: Metadata = { title: "Onboarding — BitOoda" };

const steps = [
  {
    title: "Inquire",
    body: "Reach out to our team to discuss your objectives and confirm institutional eligibility.",
  },
  {
    title: "Verification",
    body: "Complete institutional and accredited-participant verification and review applicable disclosures.",
  },
  {
    title: "Access",
    body: "Gain access to BitOoda’s markets, products, and infrastructure across the AI economy.",
  },
];

export default function OnboardingPage() {
  return (
    <>
      <section className="pt-40 pb-20 border-b border-line">
        <Container>
          <Reveal>
            <Eyebrow>Onboarding</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display mt-6 text-[clamp(2.4rem,6vw,5rem)] max-w-4xl">
              Institutional access to the market structure for the AI economy.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-7 max-w-2xl text-lg text-muted leading-relaxed">
              Onboarding is available to institutional and accredited participants. Our team
              will guide you through eligibility, disclosures, and access.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9">
              <Button href={INQUIRE}>Inquire →</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <Section>
        <div className="grid gap-px bg-line-strong border border-line-strong md:grid-cols-3">
          {steps.map((step, i) => (
            <Reveal key={step.title} delay={i * 0.05}>
              <div className="bg-paper p-9 h-full">
                <span className="font-mono text-xs text-faint">0{i + 1}</span>
                <h2 className="mt-5 font-display text-2xl">{step.title}</h2>
                <p className="mt-4 text-muted leading-relaxed">{step.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
