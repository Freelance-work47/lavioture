import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { site } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const ease = [0.16, 1, 0.3, 1];
const up = (delay) => ({
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, delay, ease } },
});

export default function Hero() {
  const { t } = useLang();
  const [ready, setReady] = useState(false);

  return (
    <section id="top" className="relative isolate overflow-hidden bg-ink">
      <video
        src={site.videoUrl}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        aria-label="LAVOITURE — detailing automobile"
        onCanPlay={() => setReady(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />

      <div className="absolute inset-0" />
      <div className="absolute inset-0 " />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1400px] flex-col items-center justify-center px-5 pb-24 pt-32 text-center sm:px-8">
        <motion.div
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}
          className="mx-auto max-w-4xl"
        >
          <motion.div variants={up(0)} className="flex items-center justify-center gap-3">
            <span className="h-[2px] w-10 bg-racing" />
            <span className="h-[2px] w-4 bg-gold" />
            <span className="font-mono text-[10px] uppercase tracking-[0.32em] text-white/75">
              {t.hero.tag}
            </span>
          </motion.div>

          <motion.h1 variants={up(0.05)} className="mt-6 font-display uppercase leading-[0.88]">
            <span className="block text-[clamp(3rem,10vw,8rem)] text-white">{t.hero.title}</span>
            <span className="mx-auto mt-2 block max-w-3xl text-[clamp(1.35rem,3.4vw,2.6rem)] leading-[1.1] text-white/95">
              <span className="text-racing">—</span> {t.hero.headline}
            </span>
          </motion.h1>

          <motion.p
            variants={up(0.1)}
            className="mx-auto mt-6 max-w-xl text-[15px] leading-[1.65] text-white/85 sm:text-base"
          >
            {t.hero.textLines ? (
              <>
                {t.hero.textLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
                <span className="mt-3 flex items-center justify-center gap-3">
                  <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold/90 sm:w-12" />
                  <span className="font-display text-[clamp(1.45rem,3.8vw,2.35rem)] font-bold leading-none tracking-[0.12em] text-white [text-shadow:0_2px_18px_rgba(255,255,255,0.55),0_8px_30px_rgba(0,0,0,0.75)]">
                    {t.hero.textEmphasis}.
                  </span>
                  <span className="h-px w-8 bg-gradient-to-l from-transparent to-gold/90 sm:w-12" />
                </span>
              </>
            ) : (
              t.hero.text
            )}
          </motion.p>

          <motion.div
            variants={up(0.15)}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-3 rounded-full bg-racing px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white shadow-[0_18px_45px_-18px_rgba(181,18,42,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-racing/90"
            >
              {t.hero.services}
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 rounded-full border border-white/35 bg-white/5 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.18em] text-white backdrop-blur-md transition-colors duration-300 hover:border-white hover:bg-white hover:text-ink"
            >
              {t.hero.book}
            </a>
          </motion.div>
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 items-center gap-3 font-mono text-[9px] uppercase tracking-[0.3em] text-white/55 transition-colors hover:text-white sm:flex"
        >
          <ChevronDown className="h-4 w-4 animate-bounce" />
          {t.hero.scroll}
        </motion.a>
      </div>
    </section>
  );
}