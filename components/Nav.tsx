"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navItems, INQUIRE } from "@/lib/content";
import { Wordmark } from "@/components/Wordmark";
import { TrinityHoverSpin } from "@/components/TrinitySpin";
import { ThemeToggle } from "@/components/ThemeToggle";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Same-page anchor links (e.g. "/#vision") are scrolled manually so they fire
  // every click — Next's <Link> otherwise keeps scroll position when the (single)
  // Page is already in the viewport. Cross-page links fall through to <Link>.
  const handleAnchorClick =
    (href: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (pathname !== "/" || !href.startsWith("/#")) return;
      const el = document.getElementById(href.slice(2));
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth" });
      history.pushState(null, "", href);
      setOpen(false);
    };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 border-b ${
        scrolled || open
          ? "bg-paper/85 backdrop-blur-md border-line"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto max-w-[1240px] px-6 h-20 flex items-center justify-between">
        <Link
          href="/"
          aria-label="BitOoda home"
          className="shrink-0 flex items-center gap-2.5 text-ink"
        >
          <TrinityHoverSpin size={28} />
          <Wordmark className="h-9 w-auto" />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleAnchorClick(item.href)}
              className="font-mono text-xs uppercase tracking-[0.14em] text-faint hover:text-ink transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <ThemeToggle />
          <a
            href={INQUIRE}
            className="bg-ink text-paper px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] hover:bg-muted transition-colors"
          >
            Inquire →
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="md:hidden flex flex-col gap-1.5 p-2 -mr-2"
        >
          <span
            className={`block h-px w-6 bg-ink transition-transform ${open ? "translate-y-[6px] rotate-45" : ""}`}
          />
          <span className={`block h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span
            className={`block h-px w-6 bg-ink transition-transform ${open ? "-translate-y-[6px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {open && (
        <div className="md:hidden border-t border-line bg-paper">
          <div className="mx-auto max-w-[1240px] px-6 py-6 flex flex-col gap-5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={handleAnchorClick(item.href)}
                className="font-mono text-sm uppercase tracking-[0.14em] text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={INQUIRE}
              className="bg-ink text-paper px-4 py-3 text-xs font-mono uppercase tracking-[0.14em] text-center"
            >
              Inquire →
            </a>
            <ThemeToggle className="flex items-center gap-2 self-start font-mono text-sm uppercase tracking-[0.14em]" />
          </div>
        </div>
      )}
    </header>
  );
}
