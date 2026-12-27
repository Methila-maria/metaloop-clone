import autoHeroImg from '../assets/images/auto_hero_assembly_1798139822237.jpg';
import sellingHeroImg from '../assets/images/selling_hero_scrap_1798139822035.jpg';
import financingHeroImg from '../assets/images/financing_hero_coins_1798139821452.jpg';
import financingNetworkImg from '../assets/images/financing_network_split_1798139822118.jpg';
import logisticsHeroImg from '../assets/images/logistics_hero_yard_1798139822368.jpg';
import logisticsAerialImg from '../assets/images/logistics_aerial_trucks_1798139823477.jpg';
import specialistPaulImg from '../assets/images/specialist_paul_1798139823412.jpg';
import { IMAGES } from './siteData.ts';

export const SOLUTION_IMAGES = {
  autoHero: autoHeroImg,
  buyingHero: IMAGES.heroFoundry,
  sellingHero: sellingHeroImg,
  financingHero: financingHeroImg,
  financingNetwork: financingNetworkImg,
  logisticsHero: logisticsHeroImg,
  logisticsAerial: logisticsAerialImg,
  specialistPaul: specialistPaulImg,
  portalPreviewCopper: IMAGES.copperBales,
  portalPreviewAlu: IMAGES.aluminumScrap,
  portalPreviewCoils: IMAGES.steelCoils,
  portalPreviewLogistics: IMAGES.metalLogistics,
} as const;

export const PAGE_META: Record<string, { title: string; description: string }> = {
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
    title: 'Copper — Metaloop',
    description: 'Copper scrap trading and sourcing route — Metaloop.',
  },
  '/metals/aluminum/': {
    title: 'Aluminum — Metaloop',
    description: 'Aluminum scrap trading and sourcing route — Metaloop.',
  },
  '/metals/stainless-steel/': {
    title: 'Stainless Steel — Metaloop',
    description: 'Stainless steel scrap trading and sourcing route — Metaloop.',
  },
  '/metals/ferrous/': {
    title: 'Ferrous Metals — Metaloop',
    description: 'Ferrous metals trading and sourcing route — Metaloop.',
  },
  '/metals/ferrous-metals/': {
    title: 'Ferrous Metals — Metaloop',
    description: 'Ferrous metals trading and sourcing route — Metaloop.',
  },
  '/scrap-metal-price/': {
    title: 'Scrap Prices — Metaloop',
    description: 'Metaloop scrap prices resource route.',
  },
  '/resources/scrap-prices/': {
    title: 'Scrap Prices — Metaloop',
    description: 'Metaloop scrap prices resource route.',
  },
  '/datahub/': {
    title: 'Datahub — Metaloop',
    description: 'Metaloop Datahub resource route.',
  },
  '/resources/datahub/': {
    title: 'Datahub — Metaloop',
    description: 'Metaloop Datahub resource route.',
  },
  '/resources/blog/': {
    title: 'Blog — Metaloop',
    description: 'Metaloop blog resource route.',
  },
};

export const SELLING_FIVE_STEPS = [
  {
    number: '1',
    text: 'Seller enters the commodity they wish to sell on Metaloop.',
  },
  {
    number: '2',
    text: 'Metaloop team qualifies the request.',
  },
  {
    number: '3',
    text: 'Metaloop shortlists the top potential interested buyers.',
  },
  {
    number: '4',
    text: 'Best price offer accepted.',
  },
  {
    number: '5',
    text: 'Metaloop organises the delivery & payment from the seller to the buyer.',
  },
] as const;

export const FINANCING_PILLARS = [
  {
    id: 'cash',
    title: 'Optimize Cash Management',
    summary:
      'Align scrap inflows and raw material outflows to your exact treasury calendar with predictable, transparent settlement schedules.',
  },
  {
    id: 'timing',
    title: 'Get Paid Earlier or Pay Later',
    summary:
      'Choose accelerated payout upon loading as a seller, or extended payment terms upon delivery as a buyer—keeping operations liquid.',
  },
  {
    id: 'capital',
    title: 'Unlock Working Capital',
    summary:
      'Free up cash tied in transit or multi-week smelter cycles so you can reinvest directly in production lines, inventory, and growth.',
  },
  {
    id: 'risk',
    title: 'Mitigate Risk',
    summary:
      'Trade with a single credit-insured contractual partner, protecting your balance sheet against counterparty default and market shocks.',
  },
] as const;

export const LOGISTICS_CAPABILITIES = [
  {
    id: 'pickup',
    title: 'Timely pick up',
    summary: 'Container swaps and yard collections scheduled around your exact plant shifts.',
  },
  {
    id: 'delivery',
    title: 'Prompt delivery',
    summary: 'Reliable road, rail, and intermodal freight delivering material right on spec.',
  },
  {
    id: 'refinement',
    title: 'Flawless refinement',
    summary: 'Coordinated processing with vetted smelters and recyclers across Europe.',
  },
  {
    id: 'qc',
    title: 'Reliable quality control',
    summary: 'Pre-verified material grading, weighbridge slips, and digital documentation.',
  },
  {
    id: 'overview',
    title: '24/7 process and transaction overview',
    summary: 'Real-time status tracking for every load, invoice, and compliance certificate.',
  },
  {
    id: 'modify',
    title: 'Easily modify pick up or delivery frequency with just a few clicks',
    summary: 'Adjust volumes and recurring lanes directly inside the Metaloop Portal.',
  },
] as const;
