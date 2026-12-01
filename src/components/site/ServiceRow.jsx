import { ArrowRight, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import VideoFrame from '@/components/site/VideoFrame';
import { requestService } from '@/lib/booking';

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
          badge={row.tag}
          ratio="aspect-[4/3]"
        />
      </div>

      <div className={reversed ? 'lg:order-1' : ''}>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] tracking-[0.24em] text-racing">{num}</span>
          <span className="h-[2px] w-8 bg-racing" />
          <span className="font-mono text-[11px] uppercase tracking-[0.24em] text-ink/70">
            {row.tag}
          </span>
        </div>

        <h3 className="mt-4 font-display text-[clamp(1.6rem,3.2vw,2.6rem)] uppercase leading-[1] text-ink">
          {row.title}
          <span className="mt-1 block text-racing">{row.accent}</span>
        </h3>

        <p className="mt-5 text-[16px] leading-relaxed text-ink">{row.desc}</p>

        {row.slogan && (
          <p className="mt-5 border-s-2 border-gold ps-4 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] text-ink">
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
          className="group mt-7 inline-flex items-center gap-3 rounded-full border border-racing px-6 py-3.5 font-mono text-[10.5px] uppercase tracking-[0.18em] text-racing transition-colors duration-300 hover:bg-racing hover:text-white"
        >
          {row.cta}
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1 rtl:-scale-x-100 rtl:group-hover:-translate-x-1" />
        </button>
      </div>
    </motion.article>
  );
}