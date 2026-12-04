// ─── LAVOITURE · single source of truth ────────────────────────────────────
import { assetUrl } from './assets';

export const site = {
  name: 'LAVOITURE',
  phoneDisplay: '0770 300 305',
  phoneRaw: '+213770300305',
  whatsappDisplay: '0770 275 161',
  whatsappNumber: '213770275161',
  whatsappIntl: '+213 770 275 161',
  address: 'A. de l’Est, Dar El Beïda 16033, Alger',
  mapsLink: 'https://maps.app.goo.gl/2guqdGxrWdL7wzTc9?g_st=iw',
  mapsEmbed:
    'https://www.google.com/maps?q=LAVOITURE-ALGERIE,+A.+de+l%27Est,+Dar+El+Be%C3%AFda+16033&output=embed',
  videoUrl: assetUrl('media/lavioture/hero.mp4'),
  posterUrl: assetUrl('images/lavioture/poster.png'),
  patternUrl: assetUrl('images/lavioture/pattern.png'),
  socials: {
    instagram: 'https://www.instagram.com/lav_oiture?hvrq=d2NzZ2QzdnMzMGpk',
    tiktok: 'https://www.tiktok.com/@detailing.10?_r=1&_t=ZS-9BlQlvN11nT',
    facebook: 'https://www.facebook.com/share/1RisdLsLV6/',
  },
};

export const videos = {
  detailing: {
    making: assetUrl('media/lavioture/detailing-making.mp4'),
    extResults: assetUrl('media/lavioture/detailing-exterior-results.mp4'),
    intResults: assetUrl('media/lavioture/detailing-interior-results.mp4'),
  },
  film: {
    making: assetUrl('media/lavioture/film-making.mp4'),
    results: assetUrl('media/lavioture/film-results.mp4'),
  },
  ppf: {
    making: assetUrl('media/lavioture/ppf-making.mp4'),
    results: assetUrl('media/lavioture/ppf-results.mp4'),
  },
  wash: {
    making: assetUrl('media/lavioture/wash-making.mp4'),
    results: assetUrl('media/lavioture/wash-results.mp4'),
  },
};

export const waLink = (
  message = 'Bonjour LAVOITURE, je souhaite réserver un service pour ma voiture.',
) => `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;

export const navLinks = [
  { key: 'home', href: '#top' },
  { key: 'about', href: '#about' },
  { key: 'services', href: '#services' },
  { key: 'work', href: '#work' },
  { key: 'reviews', href: '#reviews' },
  { key: 'contact', href: '#contact' },
];

/** Google reviews — names and wording kept exactly as published. */
export const reviews = [
  {
    name: 'Maya Aitbelkacem',
    initials: 'MA',
    quote:
      'I highly recommend them, very satisfied with the polishing, kind and very professional staff, keep up the good work.',
  },
  {
    name: 'Yac',
    initials: 'Y',
    quote:
      'Exceptional detailing service! My vehicle has never looked so immaculate. Impressive professionalism and attention to detail. I highly recommend!',
  },
  {
    name: 'Abderrahim Bourahmani',
    initials: 'AB',
    quote:
      'Excellent car wash service, the result was impeccable, the staff was professional and fast. Good luck! 💪🏼🔥 …',
  },
  {
    name: 'حلوة زمان',
    initials: 'حز',
    quote:
      'Excellent company, Li Yakhadmou Tema, they are very professional, Yakhadmou M’en 9albhom, bravo Lavoiture-Algerie, you are the best!',
  },
  {
    name: 'Noufel Ammari',
    initials: 'NA',
    quote: 'Laeziz machaalah professionnel 🫶🏼 …',
  },
];