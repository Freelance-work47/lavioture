import { useState } from 'react';
import TiltBlock from '@/components/site/TiltBlock';
import GalleryTile from '@/components/site/GalleryTile';
import SectionHeading from '@/components/site/SectionHeading';
import { galleryImages } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function Gallery() {
  const { t } = useLang();
  const g = t.work;
  const [selected, setSelected] = useState(null);

  return (
    <section id="work" className="relative bg-graphite py-20 lg:py-28">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading index="04" label={g.label} title={g.title} accent={g.accent} intro={g.intro} />

        <div
          className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4"
          style={{ perspective: '1400px' }}
        >
          {g.items.map((item, i) => (
            <TiltBlock key={item.title} intensity={9} lift={48} className={i % 2 ? 'lg:mt-10' : ''}>
              <GalleryTile
                item={item}
                index={i}
                image={galleryImages[i]}
                selected={selected === i}
                dimmed={selected !== null && selected !== i}
                onSelect={setSelected}
              />
            </TiltBlock>
          ))}
        </div>
      </div>
    </section>
  );
}