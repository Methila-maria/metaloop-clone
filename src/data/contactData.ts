import contactHeroGrazImg from '../assets/images/contact_hero_graz_1798221224372.jpg';

export const CONTACT_HERO_IMAGE = contactHeroGrazImg;

export const OFFICIAL_CONTACT = {
  company: 'Metaloop Europe GmbH',
  street: 'Puchstraße 17',
  postalCity: '8020 Graz',
  country: 'Austria',
  fullAddress: 'Puchstraße 17, 8020 Graz, Austria',
  phoneDisplay: '+49 30 2192 5897',
  phoneHref: 'tel:+493021925897',
  email: 'office@metaloop.com',
  emailHref: 'mailto:office@metaloop.com',
  quoteUrl: 'https://www.metaloop.com/pro/?lng=en/',
  portalUrl: 'https://app.metaloop.com/',
  portalLoginUrl: 'https://app.metaloop.com/login',
  magicLinkUrl: 'https://app.metaloop.com/loginLink',
  forgotPasswordUrl: 'https://app.metaloop.com/forgot',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Puchstra%C3%9Fe+17%2C+8020+Graz%2C+Austria',
  osmLinkUrl:
    'https://www.openstreetmap.org/?mlat=47.05155&mlon=15.43457#map=16/47.05155/15.43457',
  osmEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=15.4225%2C47.0455%2C15.4465%2C47.0575&layer=mapnik&marker=47.05155%2C15.43457',
  coordinates: '47.0515° N, 15.4346° E',
} as const;

export const CONTACT_PAGE_META: Record<string, { title: string; description: string }> = {
  '/contact-us/': {
    title: 'Metaloop | Contact us | Get Help',
    description:
      'Contact Metaloop Europe GmbH in Graz, Austria for industrial metal scrap buying, selling, logistics, and financing inquiries.',
  },
  '/login/': {
    title: 'Log in to Metaloop — Partner Access',
    description:
      'Partner login interface preview for the Metaloop Portal. Sign in securely at app.metaloop.com.',
  },
};

export const ROLE_OPTIONS = [
  'Manufacturer',
  'Metal Recycler',
  'Trader',
  'Other',
] as const;

export type InquiryRole = (typeof ROLE_OPTIONS)[number];

export const COUNTRY_OPTIONS = [
  'Austria',
  'Germany',
  'Switzerland',
  'Italy',
  'France',
  'Spain',
  'Netherlands',
  'Belgium',
  'Poland',
  'Czech Republic',
  'Hungary',
  'Slovenia',
  'Slovakia',
  'United Kingdom',
  'United States',
  'Other',
] as const;
