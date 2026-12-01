import SectionHeading from '@/components/site/SectionHeading';
import ServiceRow from '@/components/site/ServiceRow';
import PpfDetail from '@/components/site/PpfDetail';
import { videos } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const ROW_VIDEOS = [videos.detailing.making, videos.film.making, videos.ppf.making, videos.wash.making];

export default function Services() {
  const { t } = useLang();
  const s = t.services;

  return (
    <section id="services" className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading label={s.label} title={s.title} intro={s.intro} />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {s.rows.map((row, i) => (
            <div key={row.id}>
              <ServiceRow
                row={row}
                index={i}
                video={ROW_VIDEOS[i]}
                reversed={i % 2 === 1}
              />
              {row.id === 'ppf' && (
                <div className="mt-16 lg:mt-24">
                  <PpfDetail ppf={s.ppf} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}