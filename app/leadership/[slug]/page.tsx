import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { team } from "@/lib/content";

export function generateStaticParams() {
  return team.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/leadership/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const person = team.find((p) => p.slug === slug);
  return {
    title: person ? `${person.name} — BitOoda` : "Leadership — BitOoda",
  };
}

export default async function ProfilePage(props: PageProps<"/leadership/[slug]">) {
  const { slug } = await props.params;
  const person = team.find((p) => p.slug === slug);
  if (!person) notFound();

  return (
    <section className="pt-40 pb-28">
      <Container className="max-w-[920px]">
        <Reveal>
          <Link
            href="/#leadership"
            className="font-mono text-xs uppercase tracking-[0.14em] text-faint hover:text-ink transition-colors"
          >
            ← Leadership
          </Link>
        </Reveal>

        <div className="mt-10 grid gap-12 md:grid-cols-[300px_1fr] md:items-start">
          <Reveal>
            <div className="aspect-square w-full bg-panel border border-line-strong overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={person.image}
                alt={person.name}
                className={`h-full w-full object-cover ${person.imagePosition ?? "object-center"}`}
              />
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <Eyebrow>{person.role}</Eyebrow>
            <h1 className="display mt-4 text-[clamp(2.2rem,5vw,4rem)]">{person.name}</h1>
            <p className="mt-8 text-lg text-muted leading-relaxed">{person.fullBio}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
