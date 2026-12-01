import { ArrowRight, Check, FlaskConical, Flame, Shield, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import { requestService } from '@/lib/booking';
import { waLink } from '@/lib/site';

const ICONS = [ShieldCheck, Shield, Sun, Sparkles, Flame, FlaskConical];

export default function PpfDetail({ ppf }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-gradient-to-br from-white via-mist to-[#D6D7DA] px-5 py-14 shadow-[0_40px_90px_-70px_rgba(23,23,23,0.9)] sm:px-10 lg:px-14 lg:py-16">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgba(255,255,255,0.85)_49%,transparent_60%)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-etch-dark opacity-50" />

      <div className="relative">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-[2px] w-9 bg-racing" />
            <span className="h-[2px] w-4 bg-gold" />
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-ink/70">
              {ppf.label}
            </span>
          </div>

          <div className="mt-5 flex flex-wrap items-end gap-x-5 gap-y-2">
            <h3 className="font-display text-[clamp(2.6rem,6vw,4.4rem)] uppercase leading-[0.85] text-ink">
              {ppf.title}
            </h3>
            <span className="mb-2 inline-flex items-center gap-2 rounded-full bg-gold px-3 py-1 font-mono text-[8.5px] uppercase tracking-[0.2em] text-ink">
              <span className="h-1.5 w-1.5 rounded-full bg-racing" />
              {ppf.promo.badge}
            </span>
          </div>
          <p className="mt-2 font-heading text-[15px] font-medium uppercase tracking-[0.14em] text-racing">
            {ppf.accent}
          </p>
          <p className="mt-4 max-w-xl text-[15.5px] leading-relaxed text-ink/85">{ppf.intro}</p>
        </Reveal>

        <Reveal delay={0.06}>
          <div className="mt-7 flex flex-col items-start gap-4 rounded-2xl border border-gold/60 bg-gold/95 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 rounded-full bg-ink px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.2em] text-gold">
                {ppf.promo.badge}
              </span>
              <div>
                <p className="font-display text-[17px] uppercase leading-tight text-ink">
                  {ppf.promo.title}
                </p>
                <p className="mt-1 text-[12.5px] leading-relaxed text-ink/70">{ppf.promo.text}</p>
              </div>
            </div>
            <a
              href={waLink(ppf.promo.message)}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-full bg-ink px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-gold transition-colors duration-300 hover:bg-racing hover:text-white sm:w-auto"
            >
              {ppf.promo.cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="grid gap-px overflow-hidden rounded-2xl bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
              {ppf.features.map((feature, i) => {
                const Icon = ICONS[i % ICONS.length];
                return (
                  <div
                    key={feature.title}
                    className="group bg-white/80 p-5 transition-colors duration-500 hover:bg-white"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ink">
                      <Icon className="h-4 w-4 text-gold" />
                    </span>
                    <p className="mt-4 font-mono text-[15px] uppercase tracking-[0.16em] text-ink">
                      {feature.title}
                    </p>
                    <p className="mt-2 text-[13px] leading-relaxed text-ink/75">{feature.text}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-racing">
                {ppf.whyTitle}
              </p>
              <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                {ppf.why.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/85">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-ink/70">
              {ppf.layersLabel}
            </p>
            <div className="mt-5" style={{ perspective: '1100px' }}>
              <div
                className="space-y-[3px]"
                style={{ transform: 'rotateX(9deg) rotateY(-7deg)', transformStyle: 'preserve-3d' }}
              >
                {ppf.layers.map((layer, i) => (
                  <div
                    key={layer}
                    className="group flex items-center justify-between gap-3 rounded-md border border-ink/10 bg-white/75 px-3.5 py-2.5
                     shadow-[0_10px_20px_-16px_rgba(23,23,23,0.55)] transition-all duration-300 hover:border-ink hover:bg-gold"
                    style={{ marginInlineStart: `${i * 9}px` }}
                  >
                    <span className="rounded bg-ink px-1.5 py-0.5 font-mono text-[10px] text-gold">
                      0{i + 1}
                    </span>
                    <span className="text-end font-mono text-[14px] uppercase leading-tight tracking-[0.12em] text-ink/80">
                      {layer}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => requestService('ppf')}
              className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-racing px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-ink hover:text-gold"
            >
              {ppf.cta}
              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}