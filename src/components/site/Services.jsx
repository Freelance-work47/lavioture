import SectionHeading from '@/components/site/SectionHeading';
import ServiceRow from '@/components/site/ServiceRow';
import PpfDetail from '@/components/site/PpfDetail';
import PrecisionLogo from '@/components/brand/PrecisionLogo';
import { videos } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const SERVICE_ORDER = ['detailing', 'ppf', 'film', 'wash'];
const ROW_VIDEOS = {
  detailing: videos.detailing.making,
  ppf: videos.ppf.making,
  film: videos.film.making,
  wash: videos.wash.making,
};

export default function Services() {
  const { t, dir } = useLang();
  const s = t.services;
  const precisionLogoPosition =
    dir === 'rtl'
      ? 'mr-auto md:left-8 md:right-auto lg:left-14 lg:right-auto'
      : 'ml-auto md:right-8 lg:right-14';
  const rows = SERVICE_ORDER
    .map((id) => s.rows.find((row) => row.id === id))
    .filter(Boolean);

  return (
    <section id="services" className="relative overflow-hidden bg-paper py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading label={s.label} title={s.title} intro={s.intro} />

        <div className="mt-14 space-y-16 lg:space-y-24">
          {rows.map((row, i) => (
            <div key={row.id}>
              {row.id === 'ppf' ? (
                <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-[#D6D7DA] px-5 py-10 shadow-[0_40px_90px_-70px_rgba(23,23,23,0.9)] sm:px-8 lg:px-14 lg:py-14">
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_38%,rgba(255,255,255,0.85)_49%,transparent_60%)]"
                  />
                  <div aria-hidden className="pointer-events-none absolute inset-0 grid-etch-dark opacity-50" />
                  <PrecisionLogo
                    className={`relative z-10 mb-8 w-fit md:absolute md:top-8 md:mb-0 lg:top-10 ${precisionLogoPosition}`}
                  />
                  <div className="relative">
                    <ServiceRow row={row} index={i} video={ROW_VIDEOS[row.id]} />
                    <div className="mt-12 border-t border-ink/15 pt-12 lg:mt-16 lg:pt-14">
                      <PpfDetail ppf={s.ppf} />
                    </div>
                  </div>
                </div>
              ) : (
                <ServiceRow
                  row={row}
                  index={i}
                  video={ROW_VIDEOS[row.id]}
                  reversed={i % 2 === 1}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}