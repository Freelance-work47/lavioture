import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Phone, X } from 'lucide-react';
import Logo from '@/components/brand/Logo';
import PrecisionLogo from '@/components/brand/PrecisionLogo';
import WhatsAppIcon from '@/components/brand/WhatsAppIcon';
import LanguageSwitcher from '@/components/site/LanguageSwitcher';
import { navLinks, site, waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

export default function Navbar() {
  const { t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-xl transition-shadow duration-500',
          scrolled && 'shadow-[0_12px_30px_-26px_rgba(23,23,23,0.7)]',
        )}
      >
        <div className="mx-auto flex h-[76px] max-w-[1400px] items-center justify-between gap-3 px-4 sm:px-8">
          <a
            href="#top"
            aria-label={t.nav.home}
            className="flex shrink-0 items-center gap-2.5 sm:gap-4"
          >
            <Logo size="sm" />
            <span className="hidden h-8 w-px bg-ink/15 sm:block" />
            <span className="hidden sm:block">
              <PrecisionLogo size="sm" />
            </span>
          </a>

          <nav className="hidden items-center gap-3 lg:flex xl:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative whitespace-nowrap font-mono text-[10px] uppercase tracking-[0.12em] text-ink transition-colors hover:text-racing xl:text-[9.5px] xl:tracking-[0.14em]"
              >
                {t.nav[link.key]}
                <span className="absolute -bottom-1.5 start-0 h-[2px] w-0 bg-racing transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher />
            <a
              href={`tel:${site.phoneRaw}`}
              className="hidden items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-ink/75 transition-colors hover:border-ink hover:text-ink xl:inline-flex"
            >
              <Phone className="h-3.5 w-3.5" />
              {t.nav.call}
            </a>
            <a
              href={waLink(t.waMessage)}
              target="_blank"
              rel="noreferrer"
              className="hidden items-center gap-2 rounded-full bg-racing px-5 py-2.5 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white transition-transform duration-300 hover:scale-[1.03] sm:inline-flex"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              {t.nav.book}
            </a>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? t.nav.close : t.nav.open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/20 text-ink lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-30 overflow-y-auto bg-paper px-6 pb-10 pt-24 lg:hidden"
          >
            <nav className="flex flex-col divide-y divide-ink/10 border-y border-ink/10">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i, ease: [0.16, 1, 0.3, 1] }}
                  className="flex items-center justify-between py-4 font-display text-2xl uppercase tracking-wide text-ink"
                >
                  {t.nav[link.key]}
                  <ArrowUpRight className="h-5 w-5 text-racing rtl:-scale-x-100" />
                </motion.a>
              ))}
            </nav>

            <a
              href={waLink(t.waMessage)}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex items-center justify-center gap-3 rounded-full bg-racing py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white"
            >
              <WhatsAppIcon className="h-4 w-4" /> {t.nav.book}
            </a>
            <a
              href={`tel:${site.phoneRaw}`}
              className="mt-3 flex items-center justify-center gap-2 rounded-full border border-ink/20 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-ink"
            >
              <Phone className="h-3.5 w-3.5" /> {t.nav.call} ·{' '}
              <span dir="ltr">{site.phoneDisplay}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}