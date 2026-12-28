import type { KitchenStory, QualityStandard } from './site';

export const EXPERIENCE_HERO = {
  eyebrow: 'In-Store Experience',
  headline: 'Thoughtfully calm, warmly familiar.',
  description:
    'We envision every visit to Ashritha Supermarket as an unhurried part of the week — bright aisles, clear departments, and gentle inspiration drawn from everyday home cooking.',
  imageSrc: '/images/experience-aisles.webp',
  imageAlt:
    'Wide sunlit interior of a modern neighbourhood grocery store with light timber shelving, pale cream terrazzo floor, and subtle forest-green accents.',
} as const;

export const QUALITY_STANDARDS: readonly QualityStandard[] = [
  {
    id: 'presentation',
    title: 'Clear, uncluttered aisles',
    description:
      'Displays are structured around how households actually cook and care for their homes, avoiding visual noise or crowding.',
    statusNote: 'Spatial layout',
  },
  {
    id: 'careful-handling',
    title: 'Attentive shelf presentation',
    description:
      'Everyday essentials are organised cleanly by department so visitors can browse fresh produce, chilled dairy, and dry staples comfortably.',
    statusNote: 'Shelf care',
  },
  {
    id: 'seasonal-warmth',
    title: 'Editorial rhythm, not clutter',
    description:
      'Our stores favour warm natural light, calm wayfinding, and seasonal kitchen inspiration over loud signage.',
    statusNote: 'Visual calm',
  },
];

export const KITCHEN_STORIES: readonly KitchenStory[] = [
  {
    id: 'tomato-pappu',
    tag: 'Comfort Classic',
    title: 'Tomato pappu',
    subtitle: 'Slow warmth, bright acidity, and the aroma of tempering.',
    story:
      'In countless kitchens, tomato pappu marks the heart of a comforting weekday meal. Soft lentils gently simmered with ripe red tomatoes and finished with sizzling mustard seeds, garlic, and crisp curry leaves bring together simplicity and quiet richness — a dish celebrated for how effortlessly familiar staples come together.',
    moodNote: 'Celebrated in our Produce, Rice and pulses, and Cooking essentials departments.',
    imageSrc: '/images/story-tomato-pappu.webp',
    imageAlt:
      'Warm bowl of South Indian tomato pappu garnished with crisp curry leaves and a brushed brass spoon on cream linen.',
    accent: 'tomato',
  },
  {
    id: 'lemon-rice',
    tag: 'Bright & Golden',
    title: 'Lemon rice',
    subtitle: 'Sunny turmeric warmth folded with toasted crunch and citrus.',
    story:
      'Few everyday dishes capture morning sunshine like lemon rice. Fluffy grains brightened with turmeric, fresh lemon, roasted peanuts, and fragrant curry leaves feel equally at home packed for a busy afternoon or served simply beside crisp snacks at the dining table.',
    moodNote: 'Inspired by everyday staples across Rice and pulses, Produce, and Cooking essentials.',
    imageSrc: '/images/story-lemon-rice.webp',
    imageAlt:
      'Golden South Indian lemon rice speckled with roasted peanuts and curry leaves beside a fresh lemon wedge in a cream ceramic bowl.',
    accent: 'mango',
  },
  {
    id: 'vegetable-upma',
    tag: 'Morning Ritual',
    title: 'Vegetable upma',
    subtitle: 'Wholesome warmth to begin a calm morning.',
    story:
      'Soft, savoury, and gently aromatic, vegetable upma turns humble pantry favourites into a soothing start to the day. Coloured with sweet peas, bright carrots, and roasted cashews, it reflects the unhurried hospitality at the centre of our neighbourhood supermarket story.',
    moodNote: 'Rooted in fresh vegetables, pantry grains, and gentle morning spices.',
    imageSrc: '/images/story-vegetable-upma.webp',
    imageAlt:
      'Steaming ceramic bowl of wholesome vegetable upma with green peas, diced carrots, roasted cashews, and fragrant curry leaves.',
    accent: 'leaf',
  },
];
