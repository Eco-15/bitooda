import Link from "next/link";
import { Button } from "@/components/Button";
import { Container, Section, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { DottedSurface } from "@/components/DottedSurface";
import {
  INQUIRE,
  commodityLayer,
  traditionalMarkets,
  executionAssets,
  team,
} from "@/lib/content";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden min-h-svh pt-40 pb-24 border-b border-line">
        <DottedSurface className="-z-10 [mask-image:linear-gradient(to_top,black,black_30%,transparent_72%)]" />
        <Container className="relative z-10">
          <Reveal>
            <Eyebrow>BitOoda · AI-native market infrastructure</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="display mt-6 text-[clamp(2.6rem,7.5vw,6.5rem)] w-full">
              Building the Market Structure of the AI Economy
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-4xl font-display text-[clamp(1.5rem,3vw,2.4rem)] leading-snug text-ink">
              Architecting at the Convergence of AI Financial Markets and Infrastructure
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <div className="mt-12">
              <Button href={INQUIRE}>Inquire →</Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Larry Fink quote */}
      <section className="py-28 bg-ink text-paper">
        <Container>
          <Reveal>
            <blockquote className="display text-[clamp(1.9rem,4.5vw,3.6rem)] max-w-5xl">
              “Compute is becoming a commodity. The market structure around it has yet to be
              built.”
            </blockquote>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-[color:var(--color-faint)]">
              — Larry Fink
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Vision */}
      <Section id="vision">
        <div className="grid gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-3">
            <Reveal>
              <Eyebrow>Vision</Eyebrow>
            </Reveal>
          </div>
          <div className="md:col-span-9">
            <Reveal delay={0.05}>
              <p className="display text-[clamp(1.8rem,3.8vw,3rem)] leading-[1.12]">
                By combining infrastructure expertise, institutional market access, and
                intelligent automation, we are transforming intelligence into a tradable,
                financeable asset class.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* Market */}
      <Section id="market" alt>
        <Reveal>
          <Eyebrow>Market</Eyebrow>
          <h2 className="display mt-5 text-[clamp(2rem,4.5vw,3.6rem)] max-w-4xl">
            Transforming Compute into a globally traded commodity.
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-px bg-line-strong border border-line-strong md:grid-cols-2">
          <div className="bg-panel p-9">
            <Reveal>
              <p className="eyebrow">The foundational commodity layer around compute</p>
              <ul className="mt-6 space-y-3">
                {commodityLayer.map((item) => (
                  <li key={item} className="flex gap-3 font-display text-xl">
                    <span className="text-faint font-mono text-sm pt-1">/</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="bg-panel p-9">
            <Reveal delay={0.05}>
              <p className="eyebrow">Bridging commodities in the AI Supply Chain</p>
              <ul className="mt-6 space-y-3">
                {traditionalMarkets.map((item) => (
                  <li key={item} className="flex gap-3 font-display text-xl">
                    <span className="text-faint font-mono text-sm pt-1">/</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-12 max-w-3xl text-lg text-muted leading-relaxed">
            BitOoda helps institutional clients source opportunities, structure transactions,
            and access liquidity across the critical inputs powering the AI economy. We
            combine deep market intelligence with execution expertise to support capital
            formation, risk transfer, and price discovery in compute and power.
          </p>
        </Reveal>
      </Section>

      {/* Transaction Execution */}
      <Section id="execution">
        <Reveal>
          <h2 className="display text-[clamp(2rem,4.5vw,3.6rem)] max-w-4xl">
            Physical Infrastructure Transactions
          </h2>
        </Reveal>
        <Reveal delay={0.05}>
          <p className="mt-8 max-w-3xl text-lg text-muted leading-relaxed">
            BitOoda advises on and executes transactions involving the critical
            infrastructure assets underpinning the AI economy.
          </p>
          <p className="mt-6 max-w-3xl text-lg text-muted leading-relaxed">
            Our expertise spans:
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 max-w-4xl">
            {executionAssets.map((item) => (
              <li key={item} className="flex gap-3 font-display text-xl">
                <span className="text-faint font-mono text-sm pt-1">/</span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-10 max-w-3xl text-lg text-muted leading-relaxed">
            We help buyers, sellers, developers, investors, and operators identify
            opportunities, structure transactions, and execute with confidence.
          </p>
        </Reveal>
      </Section>

      {/* Leadership */}
      <Section id="leadership">
        <Reveal>
          <Eyebrow>Leadership</Eyebrow>
          <h2 className="display mt-5 text-[clamp(2rem,4vw,3.2rem)] max-w-3xl">
            Market expertise earned over decades of execution and innovation.
          </h2>
        </Reveal>
        <div className="mt-14 grid gap-px bg-line-strong border border-line-strong sm:grid-cols-2 lg:grid-cols-4">
          {team.map((person, i) => (
            <Reveal key={person.name} delay={i * 0.05}>
              <Link
                href={`/leadership/${person.slug}`}
                className="group bg-paper p-7 h-full flex flex-col transition-colors hover:bg-panel"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-faint">{person.index}</span>
                  <span className="font-mono text-xs tracking-[0.1em] text-faint">
                    {person.initials}
                  </span>
                </div>
                <div className="mt-6 aspect-square w-full bg-panel border border-line-strong overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={person.image}
                    alt={person.name}
                    className={`h-full w-full object-cover ${person.imagePosition ?? "object-center"}`}
                  />
                </div>
                <h3 className="mt-6 font-display text-xl">{person.name}</h3>
                <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-faint">
                  {person.role}
                </p>
                <p className="mt-4 text-sm text-muted leading-relaxed flex-1">{person.bio}</p>
                <span className="mt-5 font-mono text-xs uppercase tracking-[0.12em] text-ink group-hover:underline underline-offset-4">
                  View profile →
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
