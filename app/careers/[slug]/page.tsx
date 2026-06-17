import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { ApplicationForm } from "@/components/ApplicationForm";
import { roles } from "@/lib/content";

export function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata(props: PageProps<"/careers/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const role = roles.find((r) => r.slug === slug);
  return {
    title: role ? `${role.title} — BitOoda Careers` : "Careers — BitOoda",
  };
}

export default async function RolePage(props: PageProps<"/careers/[slug]">) {
  const { slug } = await props.params;
  const role = roles.find((r) => r.slug === slug);
  if (!role) notFound();

  const meta = [role.location, role.department, role.arrangement, role.type];

  return (
    <>
      {/* Role header */}
      <section className="pt-40 pb-16 border-b border-line">
        <Container className="max-w-[920px]">
          <Reveal>
            <Link
              href="/careers"
              className="font-mono text-xs uppercase tracking-[0.14em] text-faint hover:text-ink transition-colors"
            >
              ← All positions
            </Link>
          </Reveal>
          <Reveal delay={0.05}>
            <Eyebrow>{role.department}</Eyebrow>
            <h1 className="display mt-5 text-[clamp(2.2rem,5vw,4rem)]">{role.title}</h1>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-[0.12em] text-faint">
              {meta.map((m) => (
                <span key={m}>{m}</span>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 text-lg text-muted leading-relaxed">{role.summary}</p>
          </Reveal>
        </Container>
      </section>

      {/* Role detail */}
      <section className="py-24 bg-panel">
        <Container className="max-w-[920px]">
          <div className="grid gap-14 md:grid-cols-2">
            <Reveal>
              <Eyebrow>Responsibilities</Eyebrow>
              <ul className="mt-5 space-y-3">
                {role.responsibilities.map((r) => (
                  <li key={r} className="flex gap-3 text-muted">
                    <span className="font-mono text-xs text-faint pt-1.5">→</span>
                    <span className="text-lg">{r}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.05}>
              <Eyebrow>Qualifications</Eyebrow>
              <ul className="mt-5 space-y-3">
                {role.qualifications.map((q) => (
                  <li key={q} className="flex gap-3 text-muted">
                    <span className="font-mono text-xs text-faint pt-1.5">→</span>
                    <span className="text-lg">{q}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Application */}
      <section id="apply" className="py-24 border-t border-line">
        <Container className="max-w-[920px]">
          <Reveal>
            <Eyebrow>Apply</Eyebrow>
            <h2 className="display mt-5 text-[clamp(1.8rem,3.6vw,2.8rem)]">
              Submit your application
            </h2>
            <p className="mt-5 text-muted leading-relaxed">
              We review every application. You'll receive a confirmation by email once we
              follow up.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-12">
              <ApplicationForm roleSlug={role.slug} />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
