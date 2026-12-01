import TiltBlock from '@/components/site/TiltBlock';
import SectionHeading from '@/components/site/SectionHeading';
import { useLang } from '@/lib/i18n';

export default function WhyChooseUs() {
  const { t } = useLang();
  const w = t.why;

  return (
    <section id="why-us" className="relative overflow-hidden bg-obsidian py-20 lg:py-28">
      <div className="pointer-events-none absolute -start-24 top-1/3 h-[320px] w-[320px] bg-racing/10 blur-[130px]" />
      <div className="pointer-events-none absolute end-0 bottom-0 h-[260px] w-[260px] bg-gold/[0.06] blur-[130px]" />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading index="03" label={w.label} title={w.title} accent={w.accent} intro={w.intro} />

        <div
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:gap-5"
          style={{ perspective: '1400px' }}
        >
          {w.reasons.map((reason, i) => (
            <TiltBlock key={reason.title} className="h-full" intensity={9} lift={46}>
              <div className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-graphite p-8 transition-[border-color,box-shadow] duration-500 hover:border-racing/50 hover:shadow-[0_30px_70px_-46px_rgba(227,6,19,0.7)] lg:p-10">
                <span className="pointer-events-none absolute inset-y-0 start-0 w-[2px] origin-top scale-y-0 bg-racing transition-transform duration-500 group-hover:scale-y-100" />

                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-[10px] tracking-[0.28em] text-gold">
                    0{i + 1}
                  </span>
                  <h3 className="font-heading text-lg font-semibold text-white">{reason.title}</h3>
                </div>

                <div className="mt-4 h-px w-full bg-gradient-to-r from-white/15 via-white/5 to-transparent" />

                <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-white/55 transition-colors duration-500 group-hover:text-white/75">
                  {reason.text}
                </p>
              </div>
            </TiltBlock>
          ))}
        </div>

        <div
          className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4"
          style={{ perspective: '1200px' }}
        >
          {w.stats.map((stat) => (
            <TiltBlock key={stat.label} className="h-full" intensity={7} lift={32}>
              <div className="group h-full border-t border-white/10 pt-5 transition-colors duration-500 hover:border-racing">
                <p className="font-display text-[clamp(2.2rem,5vw,3.4rem)] leading-none text-white transition-colors duration-500 group-hover:text-white">
                  {stat.value}
                  <span className="text-racing">{stat.suffix}</span>
                </p>
                <p className="mt-3 font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-white/50">
                  {stat.label}
                </p>
              </div>
            </TiltBlock>
          ))}
        </div>
      </div>
    </section>
  );
}