import { Navigation, MapPin } from 'lucide-react';
import Reveal from '@/components/site/Reveal';
import TiltBlock from '@/components/site/TiltBlock';
import SectionHeading from '@/components/site/SectionHeading';
import { site } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function Location() {
  const { t } = useLang();
  const l = t.location;

  return (
    <section id="location" className="relative overflow-hidden bg-obsidian py-20 lg:py-28">
      <div className="pointer-events-none absolute -start-20 bottom-0 h-[280px] w-[280px] bg-racing/[0.07] blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1400px] gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:gap-14">
        <div className="lg:col-span-4">
          <SectionHeading index="07" label={l.label} title={l.heading} intro={l.text} />
          <Reveal delay={0.15}>
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-3 border border-racing bg-racing px-7 py-4 font-mono text-[11px] uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-transparent hover:text-racing"
            >
              <Navigation className="h-4 w-4" />
              {l.directions}
            </a>
          </Reveal>
        </div>

        <TiltBlock className="lg:col-span-8" intensity={10} lift={50}>
          <div className="group relative h-[380px] overflow-hidden border border-white/10 transition-[border-color,box-shadow] duration-500 hover:border-racing/50 hover:shadow-[0_36px_80px_-50px_rgba(227,6,19,0.7)] lg:h-[480px]">
            <iframe
              title={l.mapTitle}
              src={site.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full"
              style={{ filter: 'invert(92%) hue-rotate(180deg) saturate(0.6) contrast(0.92)' }}
            />
            <div className="pointer-events-none absolute start-4 top-4 flex items-center gap-2 border border-white/10 bg-obsidian/90 px-4 py-2 backdrop-blur-md">
              <MapPin className="h-3.5 w-3.5 text-racing" />
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white">LAVOITURE</span>
            </div>          </div>
        </TiltBlock>
      </div>
    </section>
  );
}