import quoteHeroIndustrialImg from '../assets/images/quote_hero_industrial_1798385893331.jpg';

export const QUOTE_HERO_IMAGE = quoteHeroIndustrialImg;

export const QUOTE_PAGE_META: Record<string, { title: string; description: string }> = {
  '/request-quote/': {
    title: 'Request a Quote — Metaloop',
    description:
      'Tell Metaloop about your metal scrap buying or selling requirements — material type, estimated volume, quality, and logistics schedule — to request a tailored quotation.',
  },
};

export const BUSINESS_TYPE_OPTIONS = [
  'Metal Recycler',
  'Manufacturer',
  'Automotive Supplier',
  'Trader',
  'Other',
] as const;

export type BusinessType = (typeof BUSINESS_TYPE_OPTIONS)[number];

export const TRANSACTION_TYPE_OPTIONS = [
  { value: 'buy', label: 'I want to Buy' },
  { value: 'sell', label: 'I want to Sell' },
] as const;

export type TransactionType = (typeof TRANSACTION_TYPE_OPTIONS)[number]['value'];

export const METAL_TYPE_OPTIONS = [
  'Copper',
  'Aluminum',
  'Stainless Steel',
  'Ferrous Metals',
  'Other',
] as const;

export type MetalType = (typeof METAL_TYPE_OPTIONS)[number];

export const QUANTITY_UNIT_OPTIONS = ['Kilograms', 'Metric Tons'] as const;

export type QuantityUnit = (typeof QUANTITY_UNIT_OPTIONS)[number];

/** Verified value points from https://www.metaloop.com/pro/ */
export const WHY_CHOOSE_METALOOP_POINTS = [
  'Innovative, technology-driven solutions',
  'Fast, reliable logistics for all your scrap needs',
  'Transparent pricing with real-time market insights',
] as const;

export { QUOTE_FILE_CONSTRAINTS } from '../lib/quoteValidation.ts';
