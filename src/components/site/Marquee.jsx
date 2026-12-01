import { useLang } from '@/lib/i18n';

export default function Marquee() {
  const { t } = useLang();
  const line = [...t.marquee, ...t.marquee, ...t.marquee];

  return (
    <div dir="ltr" className="relative overflow-hidden border-y border-ink/10 bg-mist py-4">
      <div className="flex w-max animate-marquee items-center gap-8 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8">
            {line.map((item, i) => (
              <span key={`${copy}-${i}`} className="flex items-center gap-8">
                <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-ink/80">
                  {item}
                </span>
                <span className="h-[2px] w-6 bg-racing" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}