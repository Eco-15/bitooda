import type { Metadata } from "next";
import { Container, Eyebrow } from "@/components/Section";
import { Reveal } from "@/components/Reveal";
import { AnnouncementsFeed } from "@/components/AnnouncementsFeed";
import { announcements } from "@/lib/content";

export const metadata: Metadata = {
  title: "Announcements — BitOoda",
  description: "Latest desk launches, product news, and research from BitOoda.",
};

export default function AnnouncementsPage() {
  return (
    <>
      <section className="pt-40 pb-12 border-b border-line">
        <Container>
          <Reveal>
            <Eyebrow>Newsroom</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="mt-6 flex items-end justify-between gap-6">
              <h1 className="display text-[clamp(2.4rem,6vw,5rem)]">Announcements</h1>
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-faint pb-2">
                Latest
              </span>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-paper">
        <Container>
          <AnnouncementsFeed items={announcements} />
        </Container>
      </section>
    </>
  );
}
