import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import VideoFrame from '@/components/site/VideoFrame';
import { requestService } from '@/lib/booking';
import { waLink } from '@/lib/site';

export default function ServiceRow({ row, index, video, poster = '', reversed = false }) {
  const num = String(index + 1).padStart(2, '0');
  const many = (row.list?.length ?? 0) > 4;

  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
      className={`grid items-center gap-8 lg:gap-14 ${
        reversed ? 'lg:grid-cols-[1fr_1.25fr]' : 'lg:grid-cols-[1.25fr_1fr]'
      }`}
    >
      <div className={reversed ? 'lg:order-2' : ''}>
        <VideoFrame
          src={video}
          poster={poster}
          label={`${row.title} — LAVOITURE`}
          badge={row.id === 'ppf' ? 'PPF' : row.tag}
          ratio="aspect-[4/3]"
        />
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3">
          <span className={`font-mono text-[10px] tracking-[0.24em] ${row.id === 'ppf' ? 'text-[#F59E0B]' : 'text-racing'}`}>
            {num}
          </span>
          <span className={`h-[2px] w-8 ${row.id === 'ppf' ? 'bg-[#F59E0B]' : 'bg-racing'}`} />
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink/70">
            {row.tag}
          </span>
        </div>

        <h3 className={`mt-4 font-display text-[clamp(1.6rem,3.2vw,2.6rem)] uppercase leading-[1] text-ink ${row.id === 'ppf' ? 'tracking-[0.08em]' : ''}`}>
          {row.title}
          <span className={`mt-1 block ${row.id === 'ppf' ? 'text-[clamp(1.8rem,3.6vw,3rem)] font-bold leading-[0.95] tracking-[0.08em] text-[#F59E0B]' : 'text-racing'}`}>
            {row.accent}
          </span>
        </h3>

        <p className="mt-5 text-[16px] leading-relaxed text-ink">{row.desc}</p>

        {row.slogan && (
          <p className="mt-5 border-s-2 border-[#F59E0B] ps-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink">
            {row.slogan}
          </p>
        )}

        {row.blocks && (
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {row.blocks.map((block) => (
              <div key={block.title} className="border border-ink/10 bg-mist/50 p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.24em] text-racing">
                  {block.title}
                </p>
                <ul className="mt-3 space-y-2">
                  {block.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[13.5px] leading-relaxed text-ink/85">
                      <Check className="mt-0.5 h-3 w-3 shrink-0 text-racing" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {!row.blocks && row.list && (
          <ul className={`mt-6 ${many ? 'grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2' : 'space-y-2'}`}>
            {row.list.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[14px] leading-relaxed text-ink/90">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-racing" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          onClick={() => requestService(row.id)}
          className={`group mt-7 inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-mono text-[12px] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
            row.id === 'ppf'
              ? 'bg-[#F59E0B] text-ink hover:bg-ink hover:text-[#F59E0B]'
              : 'border border-racing text-racing hover:bg-racing hover:text-white'
          }`}
        >
          {row.cta}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </button>
      </div>

      {row.promo && (
        <div className="relative mt-7 flex min-h-48 w-full flex-col items-stretch gap-5 rounded-2xl border border-[#F59E0B]/50 bg-gradient-to-br from-racing via-racing to-electricdeep p-6 shadow-[0_28px_58px_-36px_rgba(181,18,42,0.85)] lg:order-3 lg:col-span-2 sm:flex-row sm:items-center sm:px-10 sm:py-8 lg:px-12">
          <div className="flex min-w-0 flex-col items-start gap-3 sm:flex-1 rtl:items-end">
            {row.promo.badge && !row.promo.badgeBelowTitle && (
              <span className="mt-0.5 shrink-0 rounded-full bg-white px-4 py-2 font-promo text-[11px] font-bold uppercase tracking-[0.18em] text-racing rtl:absolute rtl:left-10 rtl:top-8 rtl:font-body rtl:text-[12px] rtl:tracking-normal">
                {row.promo.badge}
              </span>
            )}
            <div className="w-full min-w-0 rtl:text-right">
              <p className="w-full whitespace-nowrap text-[clamp(1.35rem,2.1vw,1.75rem)] font-promo font-medium uppercase leading-[1.18] tracking-[0.035em] text-white rtl:whitespace-normal rtl:text-right rtl:text-[clamp(1.55rem,2.8vw,2.15rem)] rtl:font-semibold rtl:leading-[1.3] rtl:tracking-normal">
                {row.promo.title}
              </p>
              {row.promo.secondLine && (
                <p className="mt-1 w-full text-[clamp(1.2rem,2vw,1.55rem)] font-promo font-medium uppercase leading-[1.18] tracking-[0.06em] text-white rtl:text-right rtl:text-[clamp(1.45rem,2.6vw,2rem)] rtl:font-semibold rtl:leading-[1.3] rtl:tracking-normal">
                  {row.promo.secondLine}
                </p>
              )}
              {row.promo.badgeBelowTitle && (
                <p className="mt-1 w-full font-promo text-[clamp(1.1rem,2vw,1.5rem)] font-medium leading-[1.18] text-white rtl:text-center rtl:text-[clamp(1.45rem,2.6vw,2rem)] rtl:font-semibold">
                  {row.promo.badge}
                </p>
              )}
              <p className="mt-3 w-full text-left font-promo text-[clamp(3.25rem,6.5vw,5.25rem)] font-extrabold uppercase leading-none tracking-[0.01em] text-white rtl:text-right rtl:text-[clamp(3.75rem,7vw,5.75rem)]">
                {row.promo.price}
              </p>
              {row.promo.text && (
                <p className="mt-3 font-promo text-[16px] leading-relaxed tracking-[0.02em] text-white/90">{row.promo.text}</p>
              )}
            </div>
          </div>
          <a
            href={waLink(row.promo.message)}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex w-fit shrink-0 items-center justify-center gap-3 self-end rounded-full bg-white px-7 py-4 font-promo text-[13px] font-bold uppercase tracking-[0.18em] text-racing shadow-[0_12px_28px_-12px_rgba(255,255,255,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 hover:text-racing hover:shadow-[0_18px_36px_-14px_rgba(255,255,255,0.55)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:ms-8 sm:self-center"
          >
            {row.promo.cta}
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
          </a>
        </div>
      )}
    </motion.article>
  );
}