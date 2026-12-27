import aboutHeroImg from '../assets/images/about_hero_shavings_1798210900252.jpg';
import teamHeroImg from '../assets/images/team_hero_office_1798210898540.jpg';
import impactHeroImg from '../assets/images/impact_hero_forest_1798210898014.jpg';
import faqHeroImg from '../assets/images/faq_hero_hexagons_1798210898516.jpg';
import casesHeroImg from '../assets/images/cases_hero_industrial_1798210917121.jpg';
import impactCircularImg from '../assets/images/impact_circular_loop_1798210897331.jpg';

export const ABOUT_IMAGES = {
  aboutHero: aboutHeroImg,
  teamHero: teamHeroImg,
  impactHero: impactHeroImg,
  faqHero: faqHeroImg,
  casesHero: casesHeroImg,
  impactCircular: impactCircularImg,
} as const;

export const ABOUT_PAGE_META: Record<
  string,
  { title: string; description: string }
> = {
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
};

export interface AboutServiceItem {
  id: 'selling' | 'buying' | 'logistics' | 'financing';
  title: string;
  description: string;
  href: string;
  ctaLabel: string;
}

export const ABOUT_CORE_SERVICES: AboutServiceItem[] = [
  {
    id: 'selling',
    title: 'Selling',
    description:
      'Receive tailored, all-in-one offers backed by our global network of vetted recyclers and smelters—simplifying pricing, separation, and off-take.',
    href: '/solutions/selling/',
    ctaLabel: 'Explore Selling',
  },
  {
    id: 'buying',
    title: 'Buying',
    description:
      'Secure reliable, spec-verified secondary raw materials on schedule through our technology-enabled matchmaking platform.',
    href: '/solutions/buying/',
    ctaLabel: 'Explore Buying',
  },
  {
    id: 'logistics',
    title: 'Logistics',
    description:
      'Coordinate local and international transport, pickup scheduling, customs clearance, and quality verification through one partner.',
    href: '/solutions/logistics/',
    ctaLabel: 'Explore Logistics',
  },
  {
    id: 'financing',
    title: 'Global Financing',
    description:
      'Benefit from flexible payment timing, credit protection, and streamlined multi-currency settlement across your metal transactions.',
    href: '/solutions/financing/',
    ctaLabel: 'Explore Financing',
  },
];

export const ABOUT_WORKING_SMARTER = [
  {
    id: 'save',
    title: 'Helping you save money, time, and energy',
    summary:
      'Streamlining the entire process allows you to focus on what really matters — growing your business and maximizing profits.',
  },
  {
    id: 'silos',
    title: 'Breaking down silos - one place of truth for your team',
    summary:
      'With the Metaloop Portal, you gain enhanced visibility over your material at a local and global level. This empowers your team (from purchasing to financing) with the insights needed to make informed decisions, resulting in cost savings, increased efficiency, and financial gains.',
  },
  {
    id: 'resources',
    title: 'Saving natural resources while saving money',
    summary:
      'This unique approach allows us to simultaneously cut down your expenses and CO2 emissions.',
  },
] as const;

export const ABOUT_CREDIBILITY_ITEMS = [
  {
    id: 'companies',
    title: 'Hundreds of Companies Trust Us with Their Material',
    summary:
      'Over 400 companies, both small-medium and large enterprises, are buying or selling their metal scrap with us.',
    highlight: '400+',
  },
  {
    id: 'iso',
    title: 'ISO 9001:2015 Certification',
    summary:
      'Our relentless pursuit of excellence is reflected in our ISO 9001:2015 certification, a testament to our dedication to the highest standards of quality management.',
    highlight: 'ISO 9001:2015',
  },
  {
    id: 'growth',
    title: "Top 3 of Austria's Fastest-Growing Companies",
    summary:
      'We take great pride in being acknowledged as a leader in our field and we will continue to question the status quo and forge a more sustainable future.',
    highlight: 'TOP 3',
  },
] as const;

export const TEAM_STATS = [
  { value: '3', label: 'Continents' },
  { value: '10', label: 'Different countries' },
  { value: '18', label: 'National backgrounds' },
  { value: '21–56', label: 'Age range across our team' },
] as const;

export interface LeaderProfile {
  name: string;
  role: string;
  initials: string;
}

/** Verified leadership names and roles from live metaloop.com/about-us/team/ */
export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    name: 'Jan Pannenbäcker',
    role: 'CO-CEO & CO-FOUNDER',
    initials: 'JP',
  },
  {
    name: 'Alexander Schlick',
    role: 'CO-CEO & CO-FOUNDER',
    initials: 'AS',
  },
  {
    name: 'Patrick Gallit',
    role: 'HEAD OF GROWTH',
    initials: 'PG',
  },
  {
    name: 'Andreas Fruth',
    role: 'CHIEF TECHNOLOGY OFFICER',
    initials: 'AF',
  },
  {
    name: 'Jonathan Sivak',
    role: 'VP OF PRODUCT',
    initials: 'JS',
  },
];

export const TEAM_PILLARS = [
  {
    id: 'values',
    title: 'OUR VALUES',
    description:
      'We continuously question the status quo to build a more efficient, transparent, and sustainable metals industry for customers, partners, people, and the planet.',
  },
  {
    id: 'collaboration',
    title: 'COLLABORATION & DIVERSITY',
    description:
      'Spanning ages 21 to 56 across engineering, metal recycling, product, and finance, our team combines youthful energy with seasoned industry expertise.',
  },
  {
    id: 'mission',
    title: 'ONE SHARED MISSION',
    description:
      'Different skills and passions united by one goal: future-proofing the metal recycling industry by making it more efficient and sustainable.',
  },
] as const;

export const IMPACT_CATEGORIES = [
  {
    id: 'substitute',
    title: 'Substitution of fossil metal',
    subtitle: 'Scrap metal is used to substitute primary metal from mining',
    detail: "This is Metaloop's customers saving CO₂ in practice.",
  },
  {
    id: 'transport',
    title: 'Optimising transport',
    subtitle:
      'Metaloop cuts out intermediaries and reduces the stops the material takes',
    detail:
      'This shortens the material travel and reduces the emissions of the material transportation.',
  },
  {
    id: 'availability',
    title: 'Making scrap metal available',
    subtitle:
      'The secondary metal market is very illiquid compared to the primary market',
    detail:
      'Foundries often chose primary metal simply because recycled metal is not available. Metaloop makes recycled metal more easily available, increasing its use.',
  },
  {
    id: 'os',
    title: 'Operating system of circular economy',
    subtitle: 'Circular economies require an efficient market to grow',
    detail:
      'Metaloop is creating an efficient circular economy combining match-making, transportation & financing, therefore creating a long term incentive for the market to grow.',
  },
] as const;

export interface FAQItem {
  id: string;
  question: string;
  answer: string[];
}

export interface FAQCategory {
  id: 'solutions' | 'about';
  label: string;
  heading: string;
  items: FAQItem[];
}

/** Exact questions and authentic answers from live metaloop.com/about-us/faq/ */
export const FAQ_CATEGORIES: FAQCategory[] = [
  {
    id: 'solutions',
    label: 'Solutions',
    heading: 'Solutions',
    items: [
      {
        id: 'differ',
        question:
          'How do the services offered by Metaloop differ from those provided by other trading companies, and what unique solutions does Metaloop offer?',
        answer: [
          'We offer an All-In-One Solution for ALL your metal scrap needs, so you can focus on your core business. We have a unique, technology-driven approach that creates a more liquid market for secondary raw materials.',
          'This means we go beyond just providing high-quality materials and favorable terms. We offer transportation and financing options and prioritize an unmatched customer experience, using the latest digital technology while still maintaining personal interaction.',
          'We have an extensive database, providing unique insights and access to a broad range of factories. With a strong international network, we are well-positioned to manage all your metal scrap demands, whether you want to buy or sell.',
          'On top of that, with the Metaloop Portal, you gain enhanced visibility over your material at a local and global level. This empowers you and your team (from purchasing to financing) to make informed decisions, resulting in cost savings, increased efficiency, and financial gains.',
        ],
      },
      {
        id: 'marketplace',
        question: 'How does your managed marketplace work?',
        answer: [
          'We use a sophisticated matchmaking system that leverages cutting-edge technology to optimize the processing and delivery of metal scrap. Our system continuously monitors the ever-changing supply and demand, matching buyers and sellers in real-time to ensure that everyone receives the best possible offer.',
          'Additionally, we provide tailor-made solutions for your specific material, providing you with the flexibility and customization you need to achieve your goals. By streamlining the supply chain, we reduce costs, energy, and risks associated with metal scrap processing and logistics, which will translate into more efficiency and profitability for you and your team.',
        ],
      },
      {
        id: 'pricing',
        question: 'How does your pricing work?',
        answer: [
          'The rates we offer are directly influenced by the current prices in the metal scrap market and the LME (London Metal Exchange). Depending on quantity and quality of your metal scrap, prices are represented either as fixed prices or as formulas based on LME prices (price-fixation agreements).',
        ],
      },
      {
        id: 'quality',
        question: 'How do you ensure the delivery of high-quality materials?',
        answer: [
          'At Metaloop, we prioritize quality and have implemented a rigorous process to guarantee that only the best materials are delivered to you. Our quality control process includes several key components: inspection, on-site visits, and sample analysis.',
          "We know you value transparency and that's why we provide you photos from the loading process and samples as needed to ensure you can see the value of the material firsthand.",
        ],
      },
      {
        id: 'pickup-speed',
        question: 'How fast can you pick up the material?',
        answer: [
          'The speed at which we can pick up your material depends on various factors, such as volume and location. On average, we can typically arrange for pickup within three days. We work closely with our logistics partners to ensure that the pickup process is as smooth and seamless as possible. If you have any specific scheduling needs, please inform us, and we will make every effort to accommodate them.',
        ],
      },
      {
        id: 'after-pickup',
        question: 'What happens after the material is picked up?',
        answer: [
          'After pickup, the material is transported by our trusted logistics partner to our partner facility, where it undergoes a rigorous quality control process. Upon arrival, the metal is weighed using a calibrated scale and undergoes a visual quality check to ensure it meets our high standards.',
          'If necessary, we conduct a closer inspection using spectroanalysis. We then provide you with a weight note, quality confirmation, and credit note, ensuring you have all the necessary documentation to track and manage your metal scrap with ease.',
        ],
      },
      {
        id: 'processing',
        question: 'Can you process the material?',
        answer: [
          'While we do not offer processing and metal-cutting services ourselves, we work closely with our trusted partners to provide you with tailored solutions that help you. If the pieces of metal you are working with are too large to fit in your foundries or other processing equipment, we can work with our partners to adapt the dimensions.',
          'Our team has the expertise and resources to organize the cutting process and ensure that everything is delivered to you in the size and shape that best suits your requirements.',
        ],
      },
      {
        id: 'documents',
        question: 'How do I get the necessary documents?',
        answer: [
          'To access your documents, please log in to the Metaloop Portal, where everything you need is at your fingertips. Once logged in, you will have access to all relevant documents, including invoices, contracts, and other essential information.',
          'If you have any trouble accessing your records, please do not hesitate to contact us, and we will be happy to assist you in any way we can.',
        ],
      },
      {
        id: 'visit',
        question: 'Can you come and visit us?',
        answer: [
          "We're always delighted to connect with our customers and appreciate the opportunity to discuss business in person. If circumstances allow it, we would be pleased to arrange a visit to your location.",
          'Alternatively, we welcome you to visit us at our Graz office to discuss any inquiries or concerns.',
        ],
      },
    ],
  },
  {
    id: 'about',
    label: 'About Metaloop',
    heading: 'About Metaloop',
    items: [
      {
        id: 'scrapyard',
        question: 'Do you own a scrapyard?',
        answer: [
          'We do not have our own scrapyard. However, we have established strategic partnerships with scrapyards across Europe and beyond. This allows us to ensure the quality of the material and minimize transportation distances while operating with efficiency and environmental responsibility.',
        ],
      },
      {
        id: 'schrott24',
        question: "What's the difference between Schrott 24 & Metaloop?",
        answer: [
          'Metaloop has its roots in Schrott24, and while both entities have grown, they have evolved to serve different customer segments. Schrott24 is now primarily focused on serving B2C customers, while Metaloop has a B2B focus - we offer tailored All-In-One solutions for small, medium, and large enterprises.',
        ],
      },
      {
        id: 'countries',
        question: 'In which countries do you usually work?',
        answer: [
          'We work with enterprises around the world, including Europe, Latin America, and Asia, among other regions.',
        ],
      },
    ],
  },
];
