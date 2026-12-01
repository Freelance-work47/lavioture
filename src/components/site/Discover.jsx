import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import { site } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function Discover() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const [load, setLoad] = useState(false);

  
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: '600px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} id="discover" className="relative isolate flex min-h-[78svh] items-center overflow-hidden bg-obsidian">
      <video
        className="absolute inset-0 -z-20 h-full w-full object-cover"
        src={load ? site.videoUrl : undefined}
        poster={site.posterUrl}
        autoPlay={!reduce}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={t.discover.label}
      />
      <div className="absolute inset-0 -z-10 bg-obsidian/10" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-obsidian via-obsidian/10 to-obsidian/45" />

      <div className="mx-auto w-full max-w-[1400px] px-5 py-20 sm:px-8">
        <div className="max-w-2xl">
          <Reveal>
            <div className="flex items-center gap-3">
              <span className="h-[3px] w-8 -skew-x-[32deg] bg-racing" />
              <span className="h-[3px] w-4 -skew-x-[32deg] bg-gold" />
              <span className="label-mono ms-1 text-white/80">{t.discover.label}</span>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-4 font-display text-[clamp(1.7rem,3.6vw,2.8rem)] uppercase leading-[0.95] text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.8)]">
              {t.discover.heading}
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-3 max-w-md text-[12px] leading-relaxed text-white/85 drop-shadow-[0_1px_10px_rgba(0,0,0,0.9)] sm:text-[13px]">{t.discover.text}</p>
          </Reveal>
          <Reveal delay={0.24}>
            <motion.a
              href="#services"
              whileHover={{ y: -2 }}
              className="mt-8 inline-flex items-center gap-3 border border-racing bg-racing px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white
               shadow-[0_10px_40px_-12px_rgba(227,6,19,0.9)] transition-colors duration-300 hover:bg-gold hover:border-gold hover:shadow-gold hover:text-obsidian"
            >
              {t.discover.cta}
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}