import SectionHeading from '@/components/site/SectionHeading';
import ResultFrame from '@/components/site/ResultFrame';
import { videos } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function Results() {
  const { t } = useLang();
  const r = t.results;

  return (
    <section id="work" className="relative overflow-hidden bg-mist py-20 lg:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 grid-etch-dark opacity-50" />
      <div
        aria-hidden
        className="pointer-events-none absolute -start-32 top-1/3 h-80 w-80 rounded-full bg-racing/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading label={r.label} title={r.title} intro={r.intro} />

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5 lg:gap-5">
          <ResultFrame src={videos.film.results} name={r.names.film} />
          <ResultFrame src={videos.ppf.results} name={r.names.ppf} />
          <ResultFrame src={videos.wash.results} name={r.names.wash} />
          <ResultFrame
            src={videos.detailing.extResults}
            name={`${r.names.detailing} · ${r.ext}`}
          />
          <ResultFrame
            src={videos.detailing.intResults}
            name={`${r.names.detailing} · ${r.int}`}
          />
        </div>

      </div>
    </section>
  );
}