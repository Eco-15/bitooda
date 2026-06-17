"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Reveal } from "@/components/Reveal";
import type { Announcement } from "@/lib/content";

export function AnnouncementsFeed({ items }: { items: Announcement[] }) {
  const [active, setActive] = useState<Announcement | null>(null);

  // Close on Escape and lock body scroll while the modal is open.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [active]);

  return (
    <>
      <ul>
        {items.map((item, i) => {
          const clickable = !!item.body && !item.comingSoon;
          return (
            <Reveal key={item.title} delay={i * 0.05}>
              <li
                onClick={clickable ? () => setActive(item) : undefined}
                className={`group flex flex-col gap-4 py-9 border-b border-line md:flex-row md:items-center md:justify-between ${
                  item.comingSoon ? "opacity-50" : ""
                } ${clickable ? "cursor-pointer" : ""}`}
              >
                <span
                  className={`font-display text-2xl md:text-3xl transition-opacity ${
                    clickable ? "group-hover:opacity-60" : ""
                  }`}
                >
                  {item.title}
                </span>
                <span className="flex flex-wrap items-center gap-x-6 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-faint">
                  <span>{item.dateLabel}</span>
                  <span>{item.category}</span>
                  {clickable && (
                    <span className="transition-opacity group-hover:opacity-60" aria-hidden>
                      Read →
                    </span>
                  )}
                </span>
              </li>
            </Reveal>
          );
        })}
      </ul>

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end justify-center p-0 md:items-center md:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="announcement-modal-title"
          >
            <div className="absolute inset-0 bg-ink/40 backdrop-blur-sm" />
            <motion.div
              className="relative w-full max-w-[640px] max-h-[88vh] overflow-y-auto bg-paper border border-line-strong p-8 md:p-12"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close"
                onClick={() => setActive(null)}
                className="absolute top-5 right-5 font-mono text-xs uppercase tracking-[0.14em] text-faint hover:text-ink transition-colors"
              >
                Close ✕
              </button>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1 font-mono text-xs uppercase tracking-[0.12em] text-faint">
                <span>{active.dateLabel}</span>
                <span>{active.category}</span>
              </div>

              <h2
                id="announcement-modal-title"
                className="display mt-5 text-[clamp(1.8rem,4vw,2.6rem)]"
              >
                {active.title}
              </h2>

              {active.summary && (
                <p className="mt-4 text-lg text-muted leading-relaxed">{active.summary}</p>
              )}

              <div className="mt-6 space-y-4">
                {active.body?.map((para, i) => (
                  <p key={i} className="text-muted leading-relaxed">
                    {para}
                  </p>
                ))}
              </div>

              {active.sourceUrl && (
                <a
                  href={active.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-block font-mono text-xs uppercase tracking-[0.14em] text-faint hover:text-ink transition-colors"
                >
                  Read on LinkedIn →
                </a>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
