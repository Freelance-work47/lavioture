import { ArrowRight, Check, FlaskConical, Flame, Shield, ShieldCheck, Sparkles, Sun } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import { assetUrl } from '@/lib/assets';
import { requestService } from '@/lib/booking';

const ICONS = [ShieldCheck, Shield, Sun, Sparkles, Flame, FlaskConical];
const LAYERS_IMAGE = assetUrl('images/lavioture/ppf-layers.png');

export default function PpfDetail({ ppf }) {
  return (
    <div className="relative">
      <Reveal>
        <div className="flex items-center gap-3">
          <span className="h-[2px] w-9 bg-[#F59E0B]" />
          <span className="h-[2px] w-4 bg-[#F59E0B]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-ink/70">
            {ppf.label}
          </span>
        </div>

        <p className="mt-5 font-display text-[clamp(1.6rem,3.1vw,2.3rem)] font-extrabold uppercase leading-tight tracking-[0.12em] text-[#F59E0B]">
          {ppf.accent}
        </p>
        <p className="mt-4 max-w-xl text-[17px] font-medium leading-relaxed text-ink sm:text-[18px]">
          {ppf.intro}
        </p>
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
                    <Icon className="h-4 w-4 text-[#F59E0B]" />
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
            <p className="font-display text-[clamp(1.3rem,1.8vw,1.7rem)] font-extrabold uppercase tracking-[0.16em] text-[#F59E0B]">
              {ppf.whyTitle}
            </p>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {ppf.why.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[16px] font-medium leading-relaxed text-ink sm:text-[17px]">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-[#F59E0B]" strokeWidth={3} />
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
          <div className="mt-4 grid items-center gap-5 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <img
              src={LAYERS_IMAGE}
              alt="Vue éclatée montrant les différentes couches du film de protection"
              className="mx-auto block h-56 w-full object-contain sm:h-64 xl:h-72"
            />
            <ol className="grid gap-2">
              {ppf.layers.map((layer, i) => (
                <li
                  key={layer}
                  className="flex items-start gap-3 rounded-md border border-ink/10 bg-white/70 px-3 py-2.5"
                >
                  <span className="shrink-0 rounded bg-ink px-1.5 py-0.5 font-mono text-[10px] text-[#F59E0B]">
                    0{i + 1}
                  </span>
                  <span className="font-mono text-[12px] uppercase leading-snug tracking-[0.08em] text-ink/80">
                    {layer}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <button
            type="button"
            onClick={() => requestService('ppf')}
            className="group mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#F59E0B] px-6 py-4 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-ink hover:text-[#F59E0B]"
          >
            {ppf.cta}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}