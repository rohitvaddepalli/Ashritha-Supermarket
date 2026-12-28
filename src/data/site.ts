export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface HeroContent {
  readonly eyebrow: string;
  readonly headline: string;
  readonly supportingText: string;
  readonly primaryCta: NavLink;
  readonly secondaryCta: NavLink;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly captionTitle: string;
  readonly captionText: string;
}

export interface BrandPillar {
  readonly id: string;
  readonly icon: 'leaf' | 'sun' | 'compass' | 'heart-handshake';
  readonly title: string;
  readonly description: string;
  readonly note: string;
}

export interface Department {
  readonly id: string;
  readonly slug: string;
  readonly number: string;
  readonly name: string;
  readonly shortLabel: string;
  readonly summary: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly accent: 'leaf' | 'mango' | 'tomato';
}

export interface KitchenStory {
  readonly id: string;
  readonly tag: string;
  readonly title: string;
  readonly subtitle: string;
  readonly story: string;
  readonly moodNote: string;
  readonly imageSrc: string;
  readonly imageAlt: string;
  readonly accent: 'tomato' | 'mango' | 'leaf';
}

export interface QualityStandard {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly statusNote: string;
}

export interface StoreEntry {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly area: string;
  readonly areaLabel: string;
  readonly isSample: true;
  readonly badge: string;
  readonly summary: string;
  readonly atmosphereNote: string;
  readonly departmentFocus: readonly string[];
  readonly verificationNotes: {
    readonly address: string;
    readonly hours: string;
    readonly contact: string;
    readonly facilities: string;
    readonly directions: string;
  };
}

export interface HelpTopic {
  readonly id: string;
  readonly icon: 'map-pin' | 'clock' | 'accessibility' | 'message-square';
  readonly title: string;
  readonly description: string;
}

export interface SiteConfig {
  readonly brandName: string;
  readonly groupLine: string;
  readonly tagline: string;
  readonly siteDescription: string;
  readonly publicationNotice: string;
  readonly primaryNav: readonly NavLink[];
  readonly footerNav: readonly NavLink[];
  readonly mobileShortcut: NavLink;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Ashritha Supermarket',
  groupLine: 'Part of Ashritha Group',
  tagline: 'Welcoming neighbourhood stores for everyday essentials.',
  siteDescription:
    'Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group. Explore our core grocery departments, in-store experience, and store directory.',
  publicationNotice:
    'Preview edition — sample store entries and draft policy copy are shown for layout review until verified Ashritha Supermarket details are supplied.',
  primaryNav: [
    { label: 'Home', href: '/' },
    { label: 'Departments', href: '/departments/' },
    { label: 'Experience', href: '/experience/' },
    { label: 'Stores', href: '/stores/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],
  footerNav: [
    { label: 'About', href: '/about/' },
    { label: 'Departments', href: '/departments/' },
    { label: 'Experience', href: '/experience/' },
    { label: 'Stores', href: '/stores/' },
    { label: 'Contact', href: '/contact/' },
    { label: 'Privacy', href: '/privacy/' },
  ],
  mobileShortcut: { label: 'Stores', href: '/stores/' },
};

export const HOME_HERO: HeroContent = {
  eyebrow: 'Part of Ashritha Group',
  headline: 'Fresh everyday essentials, close to home.',
  supportingText:
    'Discover Ashritha Supermarket — welcoming neighbourhood stores, part of Ashritha Group.',
  primaryCta: { label: 'Find a store', href: '/stores/' },
  secondaryCta: { label: 'Explore departments', href: '/departments/' },
  imageSrc: '/images/hero-market.webp',
  imageAlt:
    'Sunlit modern supermarket produce display with leafy greens, ripe tomatoes, mangoes, and natural wooden crates in a warm cream interior.',
  captionTitle: 'Calm, welcoming aisles',
  captionText: 'Six thoughtfully organised departments for everyday home cooking and care.',
};

export const CORPORATE_INTRO = {
  eyebrow: 'Who we are',
  heading: 'A warm neighbourhood anchor backed by Ashritha Group.',
  paragraphs: [
    'Ashritha Supermarket is designed around the quiet rhythm of everyday home life. Rather than overwhelming aisles or cluttered promotions, our focus is on calm spaces, clear departments, and an inviting place for families to stop by.',
    'As part of Ashritha Group, this website introduces our brand philosophy, core grocery departments, and store locations so visitors can plan a relaxed in-person visit.',
  ],
  highlights: [
    {
      label: 'Identity',
      value: 'Ashritha Group',
      detail: 'Presented as part of the wider Ashritha Group brand family.',
    },
    {
      label: 'Focus',
      value: 'Six Core Departments',
      detail: 'From daily produce and pantry staples to calm home care essentials.',
    },
    {
      label: 'Experience',
      value: 'In-Person First',
      detail: 'This site is purely informational — designed to guide you into our stores.',
    },
  ],
} as const;

export const BRAND_PILLARS: readonly BrandPillar[] = [
  {
    id: 'clarity',
    icon: 'compass',
    title: 'Easy to navigate',
    description:
      'Clean sightlines and logically grouped aisles make finding everyday essentials calm and unhurried.',
    note: 'Clear wayfinding',
  },
  {
    id: 'freshness',
    icon: 'leaf',
    title: 'Care for the everyday',
    description:
      'Thoughtful presentation across produce, dairy, and pantry staples celebrates the ingredients households reach for most.',
    note: 'Thoughtful curation',
  },
  {
    id: 'atmosphere',
    icon: 'sun',
    title: 'Bright, welcoming spaces',
    description:
      'Warm daylight tones, uncluttered displays, and generous walking room create a pleasant neighbourhood visit.',
    note: 'Warm atmosphere',
  },
  {
    id: 'hospitality',
    icon: 'heart-handshake',
    title: 'People-first warmth',
    description:
      'Built to feel approachable and grounded, putting friendly in-store guidance ahead of noisy promotional clutter.',
    note: 'Neighbourhood care',
  },
];

export const SEASONAL_HIGHLIGHT = {
  eyebrow: 'Editorial kitchen note',
  title: 'Comfort in the everyday kitchen',
  summary:
    'Some of the best meals begin with simple pantry staples — warm golden lentils, fragrant curry leaves, bright citrus, and freshly cooked grains shared around the table.',
  cta: { label: 'Read our kitchen stories', href: '/experience/' },
  imageSrc: '/images/story-lemon-rice.webp',
  imageAlt:
    'Golden South Indian lemon rice with roasted peanuts and curry leaves in a matte cream ceramic bowl.',
} as const;
