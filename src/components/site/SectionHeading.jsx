import Reveal from '@/components/site/Reveal';

export default function SectionHeading({
  label,
  title,
  accent = '',
  intro = '',
  tone = 'light',
  align = 'start',
  className = '',
}) {
  const dark = tone === 'dark';

  return (
    <div className={`${align === 'center' ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <Reveal>
        <div className={`flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
          <span className="h-[2px] w-9 bg-racing" />
          <span className="h-[2px] w-4 bg-gold" />
          <span className={`font-mono text-[11px] uppercase tracking-[0.28em] ${dark ? 'text-white/70' : 'text-ink/65'}`}>
            {label}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.08}>
        <h2
          className={`mt-5 font-display uppercase leading-[0.95] tracking-[-0.01em] text-[clamp(2rem,4.4vw,3.6rem)] ${
            dark ? 'text-white' : 'text-ink'
          }`}
        >
          {title}
          {accent && <span className="block text-racing">{accent}</span>}
        </h2>
      </Reveal>

      {intro && (
        <Reveal delay={0.14}>
          <p className={`mt-4 text-[16.5px] leading-relaxed ${dark ? 'text-white/75' : 'text-ink/80'}`}>
            {intro}
          </p>
        </Reveal>
      )}
    </div>
  );
}