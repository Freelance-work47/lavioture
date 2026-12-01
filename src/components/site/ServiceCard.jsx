import { useRef } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { Image } from '@/components/ui/image';
import { waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function ServiceCard({ service, index, total, image }) {
  const { t } = useLang();
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center center'] });

  const rotateX = useTransform(scrollYProgress, [0, 1], [11, 0]);
  const lift = useTransform(scrollYProgress, [0, 1], [70, 0]);
  const fade = useTransform(scrollYProgress, [0, 0.65], [0.3, 1]);
  const imageShift = useTransform(scrollYProgress, [0, 1], ['-7%', '0%']);

  const manyPoints = service.points.length > 3;
  const num = String(index + 1).padStart(2, '0');
  const tot = String(total).padStart(2, '0');

  return (
    <motion.article
      ref={ref}
      style={
        reduced
          ? undefined
          : { rotateX, y: lift, opacity: fade, transformPerspective: 1300, transformOrigin: '50% 100%' }
      }
      className="group relative flex h-full flex-col overflow-hidden border border-white/10 bg-graphite transition-[border-color,box-shadow] duration-500 hover:border-racing/60 hover:shadow-[0_36px_80px_-46px_rgba(227,6,19,0.6)]"
    >
      <span className="pointer-events-none absolute inset-y-0 start-0 z-20 w-[3px] origin-top scale-y-0 bg-racing transition-transform duration-500 group-hover:scale-y-100" />

      <div className="relative aspect-[16/10] overflow-hidden">
        <motion.div style={reduced ? undefined : { y: imageShift }} className="h-full w-full">
          <Image
            src={image}
            alt={service.title}
            fittingType="fill"
            className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.07]"
          />
        </motion.div>

        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/25 to-transparent" />
        <div className="pointer-events-none absolute inset-0 grid-etch opacity-40 mix-blend-overlay" />

        <div className="absolute start-0 top-0 flex items-stretch border-b border-e border-white/15 bg-obsidian/85 backdrop-blur-md">
          <span className="px-3.5 py-2 font-mono text-[11px] tracking-[0.22em] text-gold">{num}</span>
          <span className="border-s border-white/15 px-2.5 py-2 font-mono text-[10px] tracking-[0.22em] text-white/40">
            / {tot}
          </span>
        </div>

      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <span className="h-[2px] w-6 -skew-x-[32deg] bg-racing" />
          <span className="h-[2px] w-3 -skew-x-[32deg] bg-electric" />
          <span className="font-mono text-[9.5px] uppercase tracking-[0.3em] text-white/35">
            {num} / {tot}
          </span>
        </div>

        <h3 className="mt-3 font-display text-2xl uppercase leading-[0.95] text-white sm:text-3xl">
          {service.title}
        </h3>

        <p className="mt-3 text-[13.5px] leading-relaxed text-white/60">{service.desc}</p>

        <div className="mt-5 h-px w-full bg-gradient-to-r from-white/20 via-white/5 to-transparent" />

        <ul className={manyPoints ? 'mt-4 flex flex-wrap gap-1.5' : 'mt-4 space-y-2'}>
          {service.points.map((point) =>
            manyPoints ? (
              <li
                key={point}
                className="border border-white/12 bg-white/[0.03] px-2.5 py-1 text-[11.5px] text-white/75 transition-colors duration-300 group-hover:border-white/25"
              >
                {point}
              </li>
            ) : (
              <li key={point} className="flex items-start gap-2.5 text-[13px] text-white/75">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" />
                {point}
              </li>
            ),
          )}
        </ul>

        <a
          href={waLink(`${t.waMessage} (${service.title})`)}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-flex w-fit items-center gap-2.5 border border-racing bg-racing px-5 py-2.5
           font-mono text-[10px] uppercase tracking-[0.22em] text-white transition-all duration-300 hover:bg-transparent hover:text-racing"
        >
          {t.services.quote}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
        </a>
      </div>
    </motion.article>
  );
}