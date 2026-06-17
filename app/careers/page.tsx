import type { Metadata } from "next";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { roles } from "@/lib/content";

export const metadata: Metadata = {
  title: "Careers — BitOoda",
  description: "Join the team building the institutional market infrastructure for the intelligence economy.",
};

export default function CareersPage() {
  return (
    <>
      <section className="pt-40 pb-12 border-b border-line">
        <Container>
          <Reveal>
            <Eyebrow>Join us</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 flex items-end justify-between gap-6">
              <h1 className="display text-[clamp(2.4rem,6vw,5rem)]">Careers</h1>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-faint pb-2">
                Open positions
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper">
        <Container>
          <ul>
            {roles.map((role, i) => (
              <Reveal key={role.slug} delay={i * 0.05}>
                <li className="border-b border-line">
                  <Link
                    href={`/careers/${role.slug}`}
                    className="group flex flex-col gap-4 py-9 md:flex-row md:items-center md:justify-between"
                  >
                    <span className="font-display text-2xl md:text-3xl transition-opacity group-hover:opacity-60">
                      {role.title}
                    </span>
                    <span className="flex flex-wrap gap-x-6 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-faint">
                      <span>{role.location}</span>
                      <span>{role.department}</span>
                      <span>{role.arrangement}</span>
                      <span>{role.type}</span>
                    </span>
                  </Link>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    </>
  );
}
