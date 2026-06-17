import Link from "next/link";
import { footerLinks, socialLinks } from "@/lib/content";
import { Wordmark } from "@/components/Wordmark";

function FooterLink({ href, external, label }: { href: string; external?: boolean; label: string }) {
  const cls = "text-sm text-faint hover:text-ink transition-colors";
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {label}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {label}
    </Link>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-paper">
      <div className="mx-auto max-w-[1240px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Wordmark className="h-6 w-auto text-ink" />
            <p className="mt-5 max-w-xs text-sm text-muted">
              Institutional market structure for the AI economy.
            </p>
          </div>

          <div>
            <span className="eyebrow">Important information</span>
            <p className="mt-4 max-w-md text-sm text-muted leading-relaxed">
              Information on this site is for institutional and accredited participants and
              does not constitute investment advice, an offer, or a solicitation. See full
              disclosures for risk, eligibility, and forward-looking-statement language.
            </p>
            <Link
              href="/disclosures"
              className="mt-4 inline-block font-mono text-xs uppercase tracking-[0.14em] text-ink hover:opacity-60 transition-opacity"
            >
              Read full disclosures →
            </Link>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-line flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((item) => (
              <FooterLink key={item.label} {...item} />
            ))}
            {socialLinks.map((item) => (
              <FooterLink key={item.label} {...item} />
            ))}
          </div>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-faint">
            © 2026 BitOoda. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
