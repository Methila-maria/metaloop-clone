export interface PageMetaEntry {
  title: string;
  description: string;
}

/**
 * Lightweight, asset-free metadata map imported directly by App.tsx so route-level
 * React.lazy() chunks do not get pulled into the initial bundle via data-file image imports.
 */
export const CANONICAL_PATH_ALIASES: Record<string, string> = {
  '/metals/ferrous/': '/metals/ferrous-metals/',
  '/scrap-metal-price/': '/resources/scrap-prices/',
  '/datahub/': '/resources/datahub/',
};

export const ALL_PAGE_META: Record<string, PageMetaEntry> = {
  '/': {
    title: 'Metaloop — The world of secondary raw materials at your fingertips',
    description:
      'Metaloop — Your all-in-one solution for secondary raw materials and metal scrap. Buying, selling, logistics, and financing connected in one platform.',
  },
  '/solutions/automotive/': {
    title: 'Reliable Automotive Scrap Metal Solutions — Metaloop',
    description:
      'Streamlining your automotive metal scrap management to keep production on track with dedicated partners, fair pricing, and the Metaloop Portal.',
  },
  '/solutions/buying/': {
    title: 'Buy Metal Scrap — Premium Secondary Raw Materials | Metaloop',
    description:
      'Source high-quality metal scrap reliably and on time. Matchmaking technology, end-to-end logistics, and complete portal visibility for industrial buyers.',
  },
  '/solutions/selling/': {
    title: 'Sell Metal Scrap — All-in-One Solution in 5 Steps | Metaloop',
    description:
      'Boost your bottom line by selling metal scrap in 5 simple steps. Matchmaking technology, managed logistics, financing, and full Metaloop Portal control.',
  },
  '/solutions/financing/': {
    title: 'Financing Solutions for Metal Scrap — Metaloop',
    description:
      'Unlock opportunities and grow your business with customized credit terms, flexible payment options, working capital release, and risk mitigation.',
  },
  '/solutions/logistics/': {
    title: 'Scrap Metal Logistics — Seamless End-to-End Transport | Metaloop',
    description:
      'Seamless metal scrap logistics with timely pickup, prompt delivery, quality control, 24/7 visibility, and a dedicated success manager.',
  },
  '/metals/copper/': {
    title: 'Copper Scrap Trading & Sourcing — Metaloop',
    description:
      'Buy and sell industrial copper scrap with Metaloop. Vetted partners, calibrated weighing, managed logistics, and full portal documentation.',
  },
  '/metals/aluminum/': {
    title: 'Aluminum Scrap Trading & Sourcing — Metaloop',
    description:
      'Source or sell industrial aluminum scrap with Metaloop—extrusions, turnings, castings, and pre-consumer grades with managed logistics.',
  },
  '/metals/stainless-steel/': {
    title: 'Stainless Steel Scrap Trading & Sourcing — Metaloop',
    description:
      'Buy and sell stainless steel scrap including 304/316L turnings, solids, and stamping skeletons with verified weighing and managed logistics.',
  },
  '/metals/ferrous-metals/': {
    title: 'Ferrous Metals Trading & Sourcing — Metaloop',
    description:
      'Manage HMS 1&2, shredded steel, and factory bundles with Metaloop. End-to-end trading, logistics, and portal visibility.',
  },
  '/metals/ferrous/': {
    title: 'Ferrous Metals Trading & Sourcing — Metaloop',
    description:
      'Manage HMS 1&2, shredded steel, and factory bundles with Metaloop. End-to-end trading, logistics, and portal visibility.',
  },
  '/resources/scrap-prices/': {
    title: 'Scrap Metal Prices & Market Insights — Metaloop',
    description:
      'Understand how Metaloop monitors scrap metal pricing trends across industrial metals and request a tailored quotation for your material.',
  },
  '/scrap-metal-price/': {
    title: 'Scrap Metal Prices & Market Insights — Metaloop',
    description:
      'Understand how Metaloop monitors scrap metal pricing trends across industrial metals and request a tailored quotation for your material.',
  },
  '/resources/datahub/': {
    title: 'Metaloop Datahub & Portal Overview — Metaloop',
    description:
      'Centralize pickups, weight notes, quality certificates, contracts, and invoices in the Metaloop Portal.',
  },
  '/datahub/': {
    title: 'Metaloop Datahub & Portal Overview — Metaloop',
    description:
      'Centralize pickups, weight notes, quality certificates, contracts, and invoices in the Metaloop Portal.',
  },
  '/resources/blog/': {
    title: 'Metaloop Blog — Market Updates & Recycling Insights',
    description:
      'Read market updates, buying and selling tips, and industrial metal recycling insights on the official Metaloop Blog.',
  },
  '/about-us/': {
    title: 'About Metaloop — Your All-in-One Solution for Metal Scrap',
    description:
      'Metaloop digitizes and simplifies the metal scrap market with an all-in-one solution spanning buying, selling, logistics, financing, and the Metaloop Portal.',
  },
  '/about-us/team/': {
    title: 'Our Team — Global DNA for Global Impact | Metaloop',
    description:
      'Meet the international Metaloop team spanning 3 continents, 10 countries, and 18 national backgrounds working to future-proof metal recycling.',
  },
  '/about-us/impact/': {
    title: 'Business Sustainability Impact — Metaloop',
    description:
      'How Metaloop drives circularity in the metals industry by substituting fossil metals, optimizing transport, and making secondary raw materials available.',
  },
  '/about-us/faq/': {
    title: 'Frequently Asked Questions (FAQ) — Metaloop',
    description:
      'Find answers about Metaloop solutions, pricing, quality control, logistics, documents, Scrapyards, Schrott24, and where we operate.',
  },
  '/case-studies/': {
    title: 'Case Studies — Metaloop',
    description:
      'Discover how industrial customers around the world save time, money, and energy with Metaloop.',
  },
  '/contact-us/': {
    title: 'Metaloop | Contact us | Get Help',
    description:
      'Contact Metaloop Europe GmbH in Graz, Austria for industrial metal scrap buying, selling, logistics, and financing inquiries.',
  },
  '/request-quote/': {
    title: 'Request a Quote — Metaloop',
    description:
      'Tell Metaloop about your metal scrap buying or selling requirements — material type, estimated volume, quality, and logistics schedule — to request a tailored quotation.',
  },
  '/login/': {
    title: 'Log in to Metaloop — Partner Access',
    description:
      'Partner login interface preview for the Metaloop Portal. Sign in securely at app.metaloop.com.',
  },
};
