import { useEffect } from 'react';
import { useLang } from '@/lib/i18n';
import { site } from '@/lib/site';

const SEO = {
  fr: {
    title: 'Detailing automobile, PPF et lavage auto à Alger | LAVOITURE',
    description:
      'LAVOITURE, atelier de detailing automobile, film solaire, protection PPF et lavage premium à Dar El Beïda, Alger.',
    locale: 'fr_DZ',
  },
  en: {
    title: 'Car detailing, PPF and car wash in Algiers | LAVOITURE',
    description:
      'LAVOITURE provides premium car detailing, window film, PPF paint protection and car wash in Dar El Beïda, Algiers.',
    locale: 'en_DZ',
  },
  ar: {
    title: 'تفصيل وحماية PPF وغسيل السيارات في الجزائر | لافواتور',
    description:
      'لافواتور لخدمات تفصيل السيارات والفيلم الحراري وحماية PPF والغسيل الاحترافي في دار البيضاء، الجزائر.',
    locale: 'ar_DZ',
  },
};

function setMeta(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export default function Seo() {
  const { lang } = useLang();

  useEffect(() => {
    const copy = SEO[lang] ?? SEO.fr;
    const canonical = 'https://lavioture.com/';

    document.title = copy.title;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    setMeta('name', 'description', copy.description);
    setMeta('name', 'twitter:title', copy.title);
    setMeta('name', 'twitter:description', copy.description);
    setMeta('property', 'og:title', copy.title);
    setMeta('property', 'og:description', copy.description);
    setMeta('property', 'og:locale', copy.locale);
    setMeta('property', 'og:url', canonical);

    let canonicalLink = document.head.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonical);

    const existing = document.getElementById('lavoiture-jsonld');
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = 'lavoiture-jsonld';
    script.type = 'application/ld+json';
    script.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'AutoRepair',
          '@id': `${canonical}#business`,
          name: 'LAVOITURE',
          description: copy.description,
          url: canonical,
          telephone: site.phoneRaw,
          image: `${canonical}images/lavioture/poster.png`,
          logo: `${canonical}images/lavioture/lavoiture-logo.png`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address,
            addressLocality: 'Dar El Beïda',
            addressRegion: 'Alger',
            postalCode: '16033',
            addressCountry: 'DZ',
          },
          areaServed: {
            '@type': 'City',
            name: 'Algiers',
          },
          hasMap: site.mapsLink,
          sameAs: [
            site.socials.instagram,
            site.socials.tiktok,
            site.socials.facebook,
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: lang === 'ar' ? 'خدمات LAVOITURE' : lang === 'en' ? 'LAVOITURE services' : 'Services LAVOITURE',
            itemListElement: [
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: lang === 'ar' ? 'تفصيل السيارات' : lang === 'en' ? 'Automotive detailing' : 'Detailing automobile' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: lang === 'ar' ? 'الفيلم الحراري' : lang === 'en' ? 'Window tint film' : 'Film solaire' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Paint Protection Film (PPF)' } },
              { '@type': 'Offer', itemOffered: { '@type': 'Service', name: lang === 'ar' ? 'غسيل السيارات' : lang === 'en' ? 'Car wash' : 'Lavage automobile' } },
            ],
          },
        },
        {
          '@type': 'WebSite',
          '@id': `${canonical}#website`,
          url: canonical,
          name: 'LAVOITURE',
          inLanguage: lang,
          publisher: { '@id': `${canonical}#business` },
        },
        {
          '@type': 'WebPage',
          '@id': `${canonical}#webpage`,
          url: canonical,
          name: copy.title,
          description: copy.description,
          inLanguage: lang,
          isPartOf: { '@id': `${canonical}#website` },
          about: { '@id': `${canonical}#business` },
        },
      ],
    });
    document.head.appendChild(script);
  }, [lang]);

  return null;
}
