"use client";

import { useEffect, useState } from "react";
import { TrinityMark } from "@/components/TrinityMark";

export function Loader() {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const duration = 2200;
    const start = performance.now();
    let raf = 0;

    const tick = (now: number) => {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setLeaving(true), 350);
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    if (leaving) document.body.style.overflow = "";
  }, [leaving]);

  if (hidden) return null;

  return (
    <div
      aria-hidden={leaving}
      onTransitionEnd={(e) => {
        if (leaving && e.propertyName === "transform") setHidden(true);
      }}
      className={`fixed inset-0 z-[100] bg-paper flex flex-col justify-end transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        leaving ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="mx-auto w-full max-w-[1240px] px-6 pb-12 md:pb-16">
        <div className="flex items-end justify-between gap-6">
          <div className="flex items-baseline">
            <span className="display text-[clamp(5rem,22vw,18rem)] leading-[0.85] tabular-nums">
              {progress}
            </span>
            <span className="font-mono text-2xl md:text-4xl text-faint ml-1">%</span>
          </div>
          <div className="flex items-center gap-3 pb-4 md:pb-8">
            <span
              className="inline-flex motion-reduce:!rotate-0"
              style={{
                transform: `rotate(${progress * 7.2}deg)`,
                transformOrigin: "center",
                transition: "transform 80ms linear",
              }}
            >
              <TrinityMark size={40} />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-faint">
              BitOoda
            </span>
          </div>
        </div>
        <div className="mt-8 h-px w-full bg-line relative overflow-hidden">
          <div
            className="absolute inset-y-0 left-0 bg-ink"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-5 font-mono text-[0.7rem] uppercase tracking-[0.2em] text-faint">
          Institutional market structure for the AI economy
        </p>
      </div>
    </div>
  );
}
