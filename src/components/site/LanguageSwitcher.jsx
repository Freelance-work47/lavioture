import { useLang } from '@/lib/i18n';
import { cn } from '@/lib/utils';

const langs = [
  { code: 'ar', label: 'AR' },
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
];

export default function LanguageSwitcher({ className = '' }) {
  const { lang, setLang, t } = useLang();

  return (
    <div
      dir="ltr"
      role="group"
      aria-label={t.nav.language}
      className={cn('flex items-center rounded-full border border-ink/15 p-0.5', className)}
    >
      {langs.map((l) => (
        <button
          key={l.code}
          type="button"
          aria-pressed={lang === l.code}
          onClick={() => setLang(l.code)}
          className={cn(
            'rounded-full px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] transition-colors',
            lang === l.code ? 'bg-racing text-white' : 'text-ink/55 hover:text-ink',
          )}
        >
          {l.label}
        </button>
      ))}
    </div>
  );
}