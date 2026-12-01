import { ArrowUp, Facebook, Instagram } from 'lucide-react';
import Logo from '@/components/brand/Logo';
import PrecisionLogo from '@/components/brand/PrecisionLogo';
import TikTokIcon from '@/components/brand/TikTokIcon';
import { navLinks, site } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const socials = [
  { key: 'instagram', href: site.socials.instagram, label: 'Instagram', Icon: Instagram },
  { key: 'tiktok', href: site.socials.tiktok, label: 'TikTok', Icon: TikTokIcon },
  { key: 'facebook', href: site.socials.facebook, label: 'Facebook', Icon: Facebook },
];

export default function Footer() {
  const { t } = useLang();
  const f = t.footer;

  return (
    <footer className="relative overflow-hidden bg-mist pt-16 text-ink">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-etch-dark opacity-40" />

      <div className="relative mx-auto max-w-[1200px] px-5 text-center sm:px-8">
        <a
          href="#top"
          aria-label={t.nav.home}
          className="inline-flex flex-wrap items-center justify-center gap-5 rounded-2xl border border-ink/10 bg-paper px-6 py-4 shadow-[0_24px_60px_-40px_rgba(23,23,23,0.45)]"
        >
          <Logo size="md" />
          <span className="h-10 w-px bg-ink/15" />
          <PrecisionLogo size="md" />
        </a>

        <p className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.24em] text-ink/80">
          {f.tagline}
        </p>

        <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70">
          {f.social}
        </p>
        <div className="mt-4 flex items-center justify-center gap-3">
          {socials.map(({ key, href, label, Icon }) => (
            <a
              key={key}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink/80 transition-colors duration-300 hover:border-racing hover:bg-racing hover:text-white"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <nav className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 border-t border-ink/15 pt-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink transition-colors hover:text-racing"
            >
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 pb-8 sm:flex-row">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70">
            © 2026 LAVOITURE — {f.rights}.
          </p>
          <a
            href="#top"
            className="group flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 transition-colors hover:text-racing"
          >
            {f.top}
            <ArrowUp className="h-3 w-3 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div className="h-[3px] w-full bg-racing" />
    </footer>
  );
}