import { ArrowRight } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import SectionHeading from '@/components/site/SectionHeading';
import { site } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function About() {
  const { t } = useLang();
  const a = t.about;

  return (
    <section id="about" className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute -end-24 top-0 h-full w-[46%] bg-cover bg-center opacity-[0.10]"
        style={{ backgroundImage: `url(${site.patternUrl})` }}
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-etch-dark opacity-40" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading label={a.label} title={a.title} />

            <Reveal delay={0.1}>
              <p className="mt-8 max-w-2xl text-[16.5px] leading-relaxed text-ink">{a.p1}</p>
            </Reveal>

            <ul className="mt-7 max-w-2xl divide-y divide-ink/10 border-y border-ink/10">
              {a.items.map((item, i) => (
                <Reveal key={item.title} delay={0.06 * i}>
                  <li className="flex items-start gap-5 py-4">
                    <span className="mt-0.5 font-mono text-[10px] tracking-[0.2em] text-racing">
                      0{i + 1}
                    </span>
                    <p className="text-[16px] leading-relaxed text-ink/85">
                      <span className="font-semibold text-ink">{item.title} :</span> {item.text}
                    </p>
                  </li>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={0.1}>
              <p className="mt-7 max-w-2xl text-[16.5px] leading-relaxed text-ink">{a.p2}</p>
            </Reveal>
          </div>

          <div className="lg:col-span-5 lg:pt-16">
            {a.highlights.length > 0 && (
              <Reveal delay={0.15}>
                <div className="relative border-s-2 border-racing ps-6">
                  <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-ink/70">
                    {a.label}
                  </p>
                  <ul className="mt-5 space-y-4">
                    {a.highlights.map((h) => (
                      <li key={h} className="flex items-center gap-3">
                        <span className="h-[6px] w-[6px] shrink-0 bg-gold" />
                        <span className="font-heading text-lg font-medium text-ink">{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}

            <Reveal delay={0.22}>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#services"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-racing px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-racing/90"
                >
                  {a.ctaServices}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-ink/20 px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-white"
                >
                  {a.ctaContact}
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}