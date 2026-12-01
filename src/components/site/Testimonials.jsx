import { Star } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import { reviews } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function Testimonials() {
  const { t } = useLang();
  const r = t.reviews;

  return (
    <section id="reviews" className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading label={r.label} title={r.title} accent={r.accent} intro={r.intro} />
          <Reveal delay={0.1}>
            <div className="flex items-center gap-3 rounded-full border border-ink/10 bg-paper px-5 py-3">
              <span className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" />
                ))}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/80">
                {r.summary}
              </span>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {reviews.map((review, i) => (
            <Reveal key={review.name} delay={0.05 * (i % 3)} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-ink/10 bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:border-racing/40 hover:shadow-[0_28px_60px_-40px_rgba(23,23,23,0.5)] sm:p-7">
                <div>
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="h-3.5 w-3.5 fill-gold text-gold" />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-[15.5px] leading-relaxed text-ink">
                    “{review.quote}”
                  </blockquote>
                </div>

                <footer className="mt-6 flex items-center gap-3 border-t border-ink/10 pt-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-racing/10 font-heading text-[12px] font-semibold text-racing">
                    {review.initials}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-semibold text-ink">{review.name}</p>
                    <p className="mt-0.5 font-mono text-[9.5px] uppercase leading-relaxed tracking-[0.14em] text-ink/70">
                      {r.meta[i]}
                    </p>
                  </div>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}