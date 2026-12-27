import { IMAGES } from './siteData.ts';

export type MetalSlug = 'copper' | 'aluminum' | 'stainless-steel' | 'ferrous-metals';

export interface MetalPageData {
  slug: MetalSlug;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  imageAlt: string;
  overview: string[];
  commonGrades: string[];
  serviceHighlights: { title: string; description: string }[];
  canonicalPath: string;
  metaTitle: string;
  metaDescription: string;
}

/** Factual B2B catalog pages built strictly from existing verified site copy and imagery */
export const METALS_DATA: Record<MetalSlug, MetalPageData> = {
  copper: {
    slug: 'copper',
    title: 'Copper Scrap Trading & Sourcing',
    eyebrow: 'Metals · Copper',
    description:
      'Industrial copper scrap buying and selling backed by vetted recyclers, transparent weighing, managed transport, and centralized portal documentation.',
    image: IMAGES.copperBales,
    imageAlt: 'Baled high-grade recycled copper wire prepared for industrial smelting',
    overview: [
      'Metaloop connects industrial suppliers and buyers of copper scrap across Europe and international markets. Whether you generate production offcuts or source feedstock for smelting, our team manages matchmaking, freight coordination, and quality verification.',
      'Upon arrival at our partner facility, material is weighed on calibrated scales and checked visually—with spectroanalysis arranged when needed—so both sides receive clear weight notes and quality documentation.',
    ],
    commonGrades: [
      'Millberry & bright copper wire',
      'Industrial production offcuts & busbars',
      'Mixed copper scrap grades',
      'Baled & dry-stored copper lots',
    ],
    serviceHighlights: [
      {
        title: 'Buying & Sourcing',
        description:
          'Reliable secondary copper supply matched to your specification and production schedule.',
      },
      {
        title: 'Selling & Off-Take',
        description:
          'Competitive all-in-one offers from vetted global smelters and recycling partners.',
      },
      {
        title: 'Managed Logistics',
        description:
          'Scheduled pickup, freight coordination, and delivery tracking handled from start to finish.',
      },
      {
        title: 'Portal Documentation',
        description:
          'Centralized access to weight notes, quality confirmations, invoices, and contracts.',
      },
    ],
    canonicalPath: '/metals/copper/',
    metaTitle: 'Copper Scrap Trading & Sourcing — Metaloop',
    metaDescription:
      'Buy and sell industrial copper scrap with Metaloop. Vetted partners, calibrated weighing, managed logistics, and full portal documentation.',
  },
  aluminum: {
    slug: 'aluminum',
    title: 'Aluminum Scrap Trading & Sourcing',
    eyebrow: 'Metals · Aluminum',
    description:
      'Pre-consumer and industrial aluminum scrap solutions supporting automotive suppliers, manufacturers, recyclers, and smelters.',
    image: IMAGES.aluminumScrap,
    imageAlt: 'Sorted industrial aluminum scrap prepared for recycling',
    overview: [
      'Secondary aluminum plays a critical role in keeping industrial supply chains reliable and lower-carbon. Metaloop works with manufacturers and foundries to place aluminum production scrap and source consistent secondary material.',
      'Our team organizes transport, loading documentation, calibrated weighing, and flexible payment terms so your operations team can focus on production rather than logistics.',
    ],
    commonGrades: [
      'Aluminum extrusions',
      'Clean turnings & machining chips',
      'Castings & foundry returns',
      'Pre-consumer industrial scrap',
    ],
    serviceHighlights: [
      {
        title: 'Automotive & Industrial Fit',
        description:
          'Closed-loop scrap programs aligned to uninterrupted manufacturing schedules.',
      },
      {
        title: 'Quality Verification',
        description:
          'Loading photos, visual checks, and sample analysis when required by specification.',
      },
      {
        title: 'Flexible Payment Terms',
        description:
          'Customized financing and settlement options tailored to recurring industrial loads.',
      },
      {
        title: 'Single Point of Contact',
        description:
          'Dedicated coordination across transport, customs documentation, and grading.',
      },
    ],
    canonicalPath: '/metals/aluminum/',
    metaTitle: 'Aluminum Scrap Trading & Sourcing — Metaloop',
    metaDescription:
      'Source or sell industrial aluminum scrap with Metaloop—extrusions, turnings, castings, and pre-consumer grades with managed logistics.',
  },
  'stainless-steel': {
    slug: 'stainless-steel',
    title: 'Stainless Steel Scrap Trading & Sourcing',
    eyebrow: 'Metals · Stainless Steel',
    description:
      'End-to-end trading, quality verification, and logistics for industrial stainless steel turnings, solids, and stamping skeletons.',
    image: IMAGES.brassTurnings,
    imageAlt: 'Sorted industrial metal turnings and alloy scrap inside a recycling facility',
    overview: [
      'Stainless steel grades require accurate identification and clean separation to protect melt value. Metaloop coordinates inspection, partner processing where cutting is needed, and delivery to vetted recycling facilities.',
      'Every transaction is tracked inside the Metaloop Portal with clear documentation—from pickup scheduling through weight notes, quality confirmation, and invoicing.',
    ],
    commonGrades: [
      '304 & 316L turnings',
      'Solid stainless steel offcuts',
      'Stamping skeletons & sheet scrap',
      'Mixed industrial alloy lots',
    ],
    serviceHighlights: [
      {
        title: 'Accurate Inspection',
        description:
          'On-site inspection and spectroanalysis via partner facilities when alloy confirmation is needed.',
      },
      {
        title: 'Sizing Through Partners',
        description:
          'If pieces are oversized for furnaces, our partner network can arrange cutting and preparation.',
      },
      {
        title: 'Cross-Border Freight',
        description:
          'Reliable European and international road transport tailored to volume and frequency.',
      },
      {
        title: 'Transparent Records',
        description:
          'All contracts, weight tickets, and credit notes stored in one central workspace.',
      },
    ],
    canonicalPath: '/metals/stainless-steel/',
    metaTitle: 'Stainless Steel Scrap Trading & Sourcing — Metaloop',
    metaDescription:
      'Buy and sell stainless steel scrap including 304/316L turnings, solids, and stamping skeletons with verified weighing and managed logistics.',
  },
  'ferrous-metals': {
    slug: 'ferrous-metals',
    title: 'Ferrous Metals Trading & Sourcing',
    eyebrow: 'Metals · Ferrous Metals',
    description:
      'High-volume ferrous scrap management—connecting steelmakers, manufacturers, and recyclers with dependable transport and settlement.',
    image: IMAGES.steelCoils,
    imageAlt: 'Heavy industrial steel coils and ferrous metal inventory ready for dispatch',
    overview: [
      'Managing high-volume ferrous scrap requires predictable transport capacity and reliable off-take partners. Metaloop coordinates recurring industrial pickups and deliveries across Europe and international trade lanes.',
      'From request qualification to calibrated weighing and documentation, our all-in-one platform streamlines steel and iron scrap operations for both buyers and sellers.',
    ],
    commonGrades: [
      'HMS 1 & 2',
      'Shredded steel scrap',
      'Factory bundles & stamping scrap',
      'Heavy industrial iron & steel offcuts',
    ],
    serviceHighlights: [
      {
        title: 'Timely Industrial Pickups',
        description:
          'Pickup planning coordinated to volume and location, keeping yard space clear.',
      },
      {
        title: 'Vetted Off-Take Network',
        description:
          'Strategic partnerships with scrapyards and mills across Europe and beyond.',
      },
      {
        title: 'Transparent Documentation',
        description:
          'Calibrated scale tickets, visual inspection notes, and consolidated invoicing.',
      },
      {
        title: 'Working Capital Support',
        description:
          'Flexible payment timing designed to simplify cash flow on recurring loads.',
      },
    ],
    canonicalPath: '/metals/ferrous-metals/',
    metaTitle: 'Ferrous Metals Trading & Sourcing — Metaloop',
    metaDescription:
      'Manage HMS 1&2, shredded steel, and factory bundles with Metaloop. End-to-end trading, logistics, and portal visibility.',
  },
};

export const RESOURCE_PAGE_META: Record<string, { title: string; description: string }> = {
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
};
