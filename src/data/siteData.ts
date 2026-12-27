import heroFoundryImg from '../assets/images/hero_foundry_clean_1797879390304.jpg';
import copperBalesImg from '../assets/images/copper_bales_1797879375790.jpg';
import sustainabilityGlobeImg from '../assets/images/sustainability_globe_1797879376221.jpg';
import metalLogisticsImg from '../assets/images/metal_logistics_1797879376441.jpg';
import aluminumScrapImg from '../assets/images/aluminum_scrap_1797879377197.jpg';
import steelCoilsImg from '../assets/images/steel_coils_1797879391296.jpg';
import brassTurningsImg from '../assets/images/brass_turnings_1797879390726.jpg';

export type LanguageCode = 'EN' | 'DE' | 'ES';

export const IMAGES = {
  heroFoundry: heroFoundryImg,
  copperBales: copperBalesImg,
  sustainabilityGlobe: sustainabilityGlobeImg,
  metalLogistics: metalLogisticsImg,
  aluminumScrap: aluminumScrapImg,
  steelCoils: steelCoilsImg,
  brassTurnings: brassTurningsImg,
} as const;

export interface NavMenuItem {
  label: string;
  href: string;
  description: string;
}

export interface NavDropdown {
  id: string;
  label: string;
  items: NavMenuItem[];
}

export const NAV_DROPDOWNS: NavDropdown[] = [
  {
    id: 'solutions',
    label: 'SOLUTIONS',
    items: [
      {
        label: 'Automotive',
        href: '/solutions/automotive/',
        description: 'Closed-loop scrap programs for OEMs and Tier-1 suppliers.',
      },
      {
        label: 'Buying',
        href: '/solutions/buying/',
        description: 'Reliable secondary raw materials at optimal pricing.',
      },
      {
        label: 'Selling',
        href: '/solutions/selling/',
        description: 'All-in-one off-take offers backed by global smelters.',
      },
      {
        label: 'Financing',
        href: '/solutions/financing/',
        description: 'Flexible payment timing and cash flow optimization.',
      },
      {
        label: 'Logistics',
        href: '/solutions/logistics/',
        description: 'End-to-end European and international freight.',
      },
    ],
  },
  {
    id: 'metals',
    label: 'METALS',
    items: [
      {
        label: 'Copper',
        href: '/metals/copper/',
        description: 'Millberry, bright copper wire, and industrial scrap.',
      },
      {
        label: 'Aluminum',
        href: '/metals/aluminum/',
        description: 'Extrusions, turnings, castings, and pre-consumer scrap.',
      },
      {
        label: 'Stainless Steel',
        href: '/metals/stainless-steel/',
        description: '304/316L turnings, solids, and stamping skeletons.',
      },
      {
        label: 'Ferrous Metals',
        href: '/metals/ferrous-metals/',
        description: 'HMS 1&2, shredded steel, and factory bundles.',
      },
    ],
  },
  {
    id: 'resources',
    label: 'RESOURCES',
    items: [
      {
        label: 'Scrap Prices',
        href: '/resources/scrap-prices/',
        description: 'Current market movements and pricing benchmarks.',
      },
      {
        label: 'Datahub',
        href: '/resources/datahub/',
        description: 'Centralized view of pickups, docs, and certificates.',
      },
      {
        label: 'Blog',
        href: '/resources/blog/',
        description: 'Market updates, buying & selling tips, and trends.',
      },
    ],
  },
  {
    id: 'about',
    label: 'ABOUT US',
    items: [
      {
        label: 'About Metaloop',
        href: '/about-us/',
        description: 'Connecting manufacturers with vetted global recyclers.',
      },
      {
        label: 'Our Team',
        href: '/about-us/team/',
        description: 'Specialists managing trade, freight, and compliance.',
      },
      {
        label: 'Impact',
        href: '/about-us/impact/',
        description: 'Cost-effective, low-carbon secondary raw materials.',
      },
      {
        label: 'FAQ',
        href: '/about-us/faq/',
        description: 'Answers about trading, logistics, and onboarding.',
      },
      {
        label: 'Case Studies',
        href: '/case-studies/',
        description: 'How industrial teams transformed scrap operations.',
      },
    ],
  },
];

export interface LocaleContent {
  contactLabel: string;
  loginCta: string;
  quoteCta: string;
  heroTitle: string;
  heroSubtitle: string;
  introP1: string;
  introP2: string;
  introP3: string;
  navLabels: {
    solutions: string;
    metals: string;
    resources: string;
    about: string;
    contact: string;
  };
}

export const LOCALE_COPY: Record<LanguageCode, LocaleContent> = {
  EN: {
    contactLabel: 'HAVE ANY QUESTIONS? CALL US',
    loginCta: 'LOG IN',
    quoteCta: 'REQUEST QUOTE',
    heroTitle: 'The world of secondary raw materials at your fingertips',
    heroSubtitle:
      'Your all-in-one solution for metal scrap. Focus on your core business, while we take care of everything, from start to finish.',
    introP1:
      "As an industrial manufacturer, whether you want to buy or sell, you'll receive our full support in managing your metal scrap. We work closely with top recyclers and smelters to ensure you make the most of your capacity, offering an All-in-One solution tailored to your needs.",
    introP2:
      'As a result, you save time, costs, and energy, while also making a positive impact on the environment.',
    introP3:
      'Embrace a streamlined and empowered approach to metal scrap management with us.',
    navLabels: {
      solutions: 'SOLUTIONS',
      metals: 'METALS',
      resources: 'RESOURCES',
      about: 'ABOUT US',
      contact: 'CONTACT',
    },
  },
  DE: {
    contactLabel: 'HABEN SIE FRAGEN? RUFEN SIE UNS AN',
    loginCta: 'ANMELDEN',
    quoteCta: 'ANGEBOT ANFORDERN',
    heroTitle: 'Die Welt der Sekundärrohstoffe auf Knopfdruck',
    heroSubtitle:
      'Ihre All-in-One-Lösung für Metallschrott. Konzentrieren Sie sich auf Ihr Kerngeschäft, während wir uns von Anfang bis Ende um alles kümmern.',
    introP1:
      'Als Industrieunternehmen erhalten Sie – egal ob Sie kaufen oder verkaufen – unsere volle Unterstützung im Management Ihrer Metallschrotte. Wir arbeiten eng mit führenden Recyclern und Schmelzwerken zusammen.',
    introP2:
      'Dadurch sparen Sie Zeit, Kosten und Energie und leisten gleichzeitig einen positiven Beitrag für die Umwelt.',
    introP3:
      'Entdecken Sie mit uns einen schlanken, transparenten Ansatz für Ihr Metallschrott-Management.',
    navLabels: {
      solutions: 'LÖSUNGEN',
      metals: 'METALLE',
      resources: 'RESSOURCEN',
      about: 'ÜBER UNS',
      contact: 'KONTAKT',
    },
  },
  ES: {
    contactLabel: '¿TIENES PREGUNTAS? LLÁMANOS',
    loginCta: 'INICIAR SESIÓN',
    quoteCta: 'SOLICITAR COTIZACIÓN',
    heroTitle: 'El mundo de las materias primas secundarias a tu alcance',
    heroSubtitle:
      'Tu solución integral para la chatarra metálica. Concéntrate en tu negocio principal mientras nos encargamos de todo, de principio a fin.',
    introP1:
      'Como fabricante industrial, tanto si deseas comprar como vender, recibirás todo nuestro respaldo en la gestión de tu chatarra metálica junto a los principales recicladores y fundiciones.',
    introP2:
      'Como resultado, ahorras tiempo, costes y energía, generando además un impacto positivo en el medio ambiente.',
    introP3:
      'Adopta con nosotros un enfoque ágil y optimizado para la gestión de tus metales secundarios.',
    navLabels: {
      solutions: 'SOLUCIONES',
      metals: 'METALES',
      resources: 'RECURSOS',
      about: 'NOSOTROS',
      contact: 'CONTACTO',
    },
  },
};

export interface PillarItem {
  id: 'selling' | 'buying' | 'logistics' | 'financing';
  title: string;
  description: string;
  ctaLabel: string;
  ctaAction: 'quote' | 'contact';
}

export const PILLARS: PillarItem[] = [
  {
    id: 'selling',
    title: 'Selling',
    description:
      'Receive an all-in-one offer from us that includes competitive pricing for your material, along with tailored recommendations for optimizing collection, separation, and logistics to meet your specific needs. As your dedicated contractual partner, we manage both local and international logistics, financing, and recycling of the material through our global network of partners.',
    ctaLabel: 'SELL NOW',
    ctaAction: 'quote',
  },
  {
    id: 'buying',
    title: 'Buying',
    description:
      'Secure essential materials on demand at optimal prices. Our matchmaking technology simplifies operations, extending your metal scrap reach beyond regional boundaries.',
    ctaLabel: 'BUY NOW',
    ctaAction: 'quote',
  },
  {
    id: 'logistics',
    title: 'Logistics',
    description:
      'Enhance pick-up efficiency and receive materials as needed. Our solutions ensure quality, consistency and provide a panoramic view of your processes, offering transparency and agile adjustments to schedules.',
    ctaLabel: 'REQUEST QUOTE',
    ctaAction: 'quote',
  },
  {
    id: 'financing',
    title: 'Financing',
    description:
      'Optimize cash flow management. Benefit from flexible payment timings, unlock vital capital and minimize financial risk.',
    ctaLabel: 'REQUEST QUOTE',
    ctaAction: 'quote',
  },
];

export interface LedgerRow {
  id: string;
  source: string;
  material: string;
  tonnage: string;
  status: 'In progress' | 'Completed';
  price: string;
}

export const LEDGER_ROWS: LedgerRow[] = [
  { id: 'ML-8842', source: 'Graz → Brescia', material: 'Aluminum 6063', tonnage: '24.6 t', status: 'In progress', price: '€48,216' },
  { id: 'ML-8839', source: 'Munich → Antwerp', material: 'Copper Millberry', tonnage: '22.1 t', status: 'In progress', price: '€181,220' },
  { id: 'ML-8831', source: 'Lyon → Bilbao', material: 'Brass Honey', tonnage: '19.8 t', status: 'Completed', price: '€112,860' },
  { id: 'ML-8827', source: 'Stuttgart → Rotterdam', material: 'Zinc Die-Cast', tonnage: '25.0 t', status: 'In progress', price: '€54,750' },
  { id: 'ML-8819', source: 'Vienna → Linz', material: 'HMS 1&2', tonnage: '110.4 t', status: 'In progress', price: '€38,640' },
  { id: 'ML-8812', source: 'Zurich → Nuremberg', material: 'Stainless 316L', tonnage: '18.6 t', status: 'Completed', price: '€45,012' },
  { id: 'ML-8808', source: 'Milan → Salzburg', material: 'Alu Zorba', tonnage: '23.9 t', status: 'In progress', price: '€44,932' },
  { id: 'ML-8804', source: 'Prague → Terni', material: 'Copper Berry', tonnage: '21.4 t', status: 'Completed', price: '€175,480' },
  { id: 'ML-8799', source: 'Bilbao → Frankfurt', material: 'Brass Turnings', tonnage: '20.2 t', status: 'Completed', price: '€98,172' },
  { id: 'ML-8795', source: 'Linz → Lünen', material: 'Zinc Scrap', tonnage: '22.0 t', status: 'Completed', price: '€47,520' },
];

export interface AwardLockup {
  id: string;
  mark: string;
  submark: string;
  caption?: string;
}

export const AWARD_LOCKUPS: AwardLockup[] = [
  { id: 'ey', mark: 'EY', submark: 'Scale-Up', caption: 'EY SCALE-UP AWARD 3X IN A ROW 2023–2025' },
  { id: 'ft-eu', mark: 'FT', submark: "EUROPE'S FASTEST\nGROWING COMPANIES", caption: "EUROPE'S FASTEST-GROWING COMPANIES 3X IN A ROW 2022–2024" },
  { id: 'ft-1000', mark: 'FT', submark: 'FT 1000\nTOP 3 AUSTRIA', caption: 'FT 1000 TOP 3 AUSTRIA 3X IN A ROW' },
  { id: 'born', mark: 'M', submark: 'BORN GLOBAL\nCHAMPION', caption: 'BORN GLOBAL CHAMPION' },
  { id: 'vdm', mark: 'VDM', submark: '', caption: 'VERBAND DEUTSCHER METALLHÄNDLER' },
  { id: 'erma', mark: 'ERMA', submark: 'EUROPEAN RAW MATERIALS ALLIANCE' },
  { id: 'greentech', mark: 'GREEN TECH', submark: 'CLUSTER' },
  { id: 'ec', mark: 'European', submark: 'Commission' },
];

export const PARTNER_NAMES = [
  'VESTBEE',
  'GUINNESS WORLD RECORDS',
  'Forbes',
  'eit RawMaterials',
  'WKO',
  'aws',
  'PROMOTING INNOVATION',
  'ICS',
  'EDEN REFORESTATION',
];

export interface CaseStudy {
  id: string;
  title: string;
  company: string;
  sector: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  impact: string[];
  quote: string;
  author: string;
  role: string;
  image: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'improving-production',
    title: "Copper smelter improves production with metaloop's all-in-one solution",
    company: 'European Copper Smelter',
    sector: 'Copper Refining',
    metric: '+18%',
    metricLabel: 'Feedstock consistency',
    challenge:
      'Irregular copper scrap shipments and inconsistent grading created furnace scheduling swings and unexpected downtime.',
    solution:
      'Consolidated sourcing across vetted European suppliers with pre-verified copper grades and coordinated multi-modal arrivals.',
    impact: [
      '18% improvement in melt-schedule predictability',
      'Single contract covering procurement, freight, and documentation',
      'Full traceability from origin yard to smelter weighbridge',
    ],
    quote: 'Metaloop eliminated the constant friction between sourcing, quality checks, and freight scheduling.',
    author: 'Operations Director',
    role: 'Secondary Copper Refining',
    image: copperBalesImg,
  },
  {
    id: 'driving-efficiency',
    title: 'Driving efficiency: How an automotive supplier became the hero with our Metaloop Portal',
    company: 'Tier-1 Automotive Supplier',
    sector: 'Automotive Manufacturing',
    metric: '42 hrs',
    metricLabel: 'Admin saved monthly',
    challenge:
      'Plant managers spent days every month manually reconciling pickups, CMRs, and invoices across regional scrap hauliers.',
    solution:
      'Deployed the Metaloop Portal across facilities so teams schedule pickups, view live weights, and download compliance documents in one hub.',
    impact: [
      '42 hours of administrative work eliminated each month',
      '100% digital Annex VII and weight-ticket audit trail',
      'Faster month-end closing for finance teams',
    ],
    quote: 'Every facility now shares one bird’s-eye view of scrap pickups, documents, and revenue.',
    author: 'Head of Plant Logistics',
    role: 'Automotive Stamping Division',
    image: aluminumScrapImg,
  },
  {
    id: 'securing-supply',
    title: 'A competitive edge: How one aluminum producer secured long-term pre-consumer scrap supply',
    company: 'Regional Aluminum Producer',
    sector: 'Aluminum Production',
    metric: '98.1%',
    metricLabel: 'On-time delivery',
    challenge:
      'Tightening EU secondary aluminum markets threatened long-term access to clean pre-consumer extrusion scrap.',
    solution:
      'Established multi-quarter supply contracts connected to industrial stamping and extrusion partners across Central Europe.',
    impact: [
      '98.1% on-time arrival across recurring monthly lanes',
      'Lowered Scope 3 emissions through verified recycled feedstock',
      'Reduced spot-market volatility exposure',
    ],
    quote: 'Long-term pre-consumer supply gave our plant the stability needed to commit to OEM contracts.',
    author: 'Raw Materials Director',
    role: 'Secondary Aluminum Mill',
    image: steelCoilsImg,
  },
  {
    id: 'overcoming-global-challenges',
    title: 'Going the distance: How one company overcame metal recycling challenges across borders',
    company: 'Cross-Border Industrial Group',
    sector: 'Metal Recycling & Logistics',
    metric: '-31%',
    metricLabel: 'Freight emissions / ton',
    challenge:
      'Exporting sorted scrap across multiple EU borders triggered recurring customs delays and empty return runs.',
    solution:
      'Metaloop coordinated intermodal rail/road lanes paired with automated green-list transfer documentation.',
    impact: [
      '99.6% first-pass customs clearance',
      '31% lower transport CO₂ per metric ton moved',
      'Predictable port cutoffs and real-time transit alerts',
    ],
    quote: 'Cross-border freight stopped being a bottleneck once compliance and carriers ran under one roof.',
    author: 'Logistics Director',
    role: 'European Scrap Operations',
    image: metalLogisticsImg,
  },
  {
    id: 'increasing-revenue',
    title: "Medium-sized company boosts revenue by tens of thousands with Metaloop's all-in-one solution",
    company: 'Precision Brass Manufacturer',
    sector: 'Machining & Fittings',
    metric: '+€65k',
    metricLabel: 'Annual scrap uplift',
    challenge:
      'Mixed brass and aluminum turnings were sold at discounted flat rates to a single local buyer.',
    solution:
      'Introduced clean source separation, optimized container pickup cycles, and direct market-linked pricing.',
    impact: [
      'Tens of thousands in additional annual scrap revenue',
      'Zero production floor clutter with timed bin swaps',
      'Transparent LME-indexed settlement statements',
    ],
    quote: 'Proper separation and transparent pricing immediately turned waste into a meaningful profit stream.',
    author: 'Managing Director',
    role: 'Precision Components GmbH',
    image: brassTurningsImg,
  },
  {
    id: 'financial-flexibility',
    title: 'The Metaloop effect: How one aluminum manufacturer took their business to the next level',
    company: 'Aluminum Extrusion Specialist',
    sector: 'Industrial Extrusion',
    metric: '€1.4M',
    metricLabel: 'Working capital freed',
    challenge:
      'Extended smelter payment cycles trapped vital working capital needed to grow extrusion capacity.',
    solution:
      'Leveraged Metaloop Financing for rapid settlement upon loading with consolidated invoicing across all sites.',
    impact: [
      '€1.4M working capital unlocked in Q1',
      'Simplified multi-currency settlement and credit protection',
      'Seamless scaling across three new European customers',
    ],
    quote: 'Flexible payment timings freed our cash flow so we could invest straight back into production.',
    author: 'Chief Financial Officer',
    role: 'Aluminum Extrusion Group',
    image: sustainabilityGlobeImg,
  },
];

export const ECOSYSTEM_DETAILS: Record<
  string,
  { title: string; group: string; summary: string }
> = {
  producers: {
    title: 'Producers',
    group: 'Supply Side · Buying',
    summary: 'Industrial stamping, machining, and extrusion plants turning clean production offcuts into predictable revenue.',
  },
  oems: {
    title: 'Large OEMs',
    group: 'Supply Side · Buying',
    summary: 'Multi-site automotive and appliance groups seeking unified compliance, tendering, and Scope 3 reporting.',
  },
  smbs: {
    title: 'SMBs',
    group: 'Supply Side · Buying',
    summary: 'Mid-sized manufacturers gaining direct access to institutional pricing, reliable pickups, and rapid payouts.',
  },
  smelters: {
    title: 'Smelters',
    group: 'Demand Side · Selling',
    summary: 'Primary and secondary refiners securing steady, spec-verified non-ferrous feedstock across borders.',
  },
  foundries: {
    title: 'Foundries',
    group: 'Demand Side · Selling',
    summary: 'Casting plants sourcing clean ingots and sorted alloys aligned precisely to furnace chemistry windows.',
  },
  steel: {
    title: 'Steel Plants',
    group: 'Demand Side · Selling',
    summary: 'Electric-arc steel mills procuring high-density ferrous and stainless grades via intermodal rail and road.',
  },
};

export const FOOTER_GENERAL_LEFT = [
  { label: 'Contact us', href: '/contact-us/' },
  { label: 'About us', href: '/about-us/' },
  { label: 'Impact', href: '/about-us/impact/' },
  { label: 'Scrap prices', href: '/resources/scrap-prices/' },
];

export const FOOTER_GENERAL_RIGHT = [
  { label: 'Datahub', href: '/resources/datahub/' },
  { label: 'Case studies', href: '/case-studies/' },
  { label: 'FAQ', href: '/about-us/faq/' },
];
