import type { Department } from './site';

export const DEPARTMENTS: readonly Department[] = [
  {
    id: 'produce',
    slug: 'produce',
    number: '01',
    name: 'Produce',
    shortLabel: 'Garden & orchard favourites',
    summary:
      'Crisp leafy greens, everyday vegetables, and seasonal fruits presented in bright, airy displays.',
    description:
      'The Produce department anchors the front of the store with colour and freshness. Thoughtfully arranged tables bring together daily cooking vegetables, herbs, and ripe fruits so visitors can browse comfortably at their own pace.',
    highlights: [
      'Everyday cooking vegetables and leafy greens',
      'Fresh aromatic herbs and citrus favourites',
      'Seasonal fruit selections in calm open displays',
    ],
    imageSrc: '/images/dept-produce.webp',
    imageAlt:
      'Fresh leafy spinach, ripe red tomatoes, yellow peppers, golden mangoes, and carrots arranged on a warm cream stone surface.',
    accent: 'leaf',
  },
  {
    id: 'rice-and-pulses',
    slug: 'rice-and-pulses',
    number: '02',
    name: 'Rice and pulses',
    shortLabel: 'Heart of the home pantry',
    summary:
      'Fragrant grains, dals, lentils, and whole legumes grouped cleanly for effortless everyday cooking.',
    description:
      'From comforting weekday dal to celebratory weekend meals, our Rice and pulses section brings together the staples that anchor South Indian and everyday family kitchens in neatly organised shelves.',
    highlights: [
      'Everyday and aromatic rice varieties',
      'Split dals and comforting lentil staples',
      'Whole legumes and traditional pantry grains',
    ],
    imageSrc: '/images/dept-rice-pulses.webp',
    imageAlt:
      'White basmati rice, yellow toor dal, orange masoor dal, chickpeas, and green moong arranged in matte cream ceramic bowls.',
    accent: 'mango',
  },
  {
    id: 'dairy',
    slug: 'dairy',
    number: '03',
    name: 'Dairy',
    shortLabel: 'Chilled morning essentials',
    summary:
      'Fresh milk, thick curd, soft paneer, and cultured kitchen staples kept in clean, well-lit chillers.',
    description:
      'Mornings and tea-time pauses rely on dependable dairy staples. The Dairy aisle keeps everyday milk, yogurt, butter, and cooking dairy calmly arranged for quick, comfortable browsing.',
    highlights: [
      'Everyday chilled milk and breakfast staples',
      'Creamy yogurt and curd varieties',
      'Paneer and butter for home recipes',
    ],
    imageSrc: '/images/dept-dairy.webp',
    imageAlt:
      'Fresh milk in a clear glass carafe, thick yogurt in a stoneware bowl, pale paneer cubes, and golden butter on cream ceramic.',
    accent: 'leaf',
  },
  {
    id: 'cooking-essentials',
    slug: 'cooking-essentials',
    number: '04',
    name: 'Cooking essentials',
    shortLabel: 'Oils, spices & tempering',
    summary:
      'Golden cooking oils, fragrant whole spices, and kitchen seasonings that bring flavour to every meal.',
    description:
      'Great home cooking relies on balanced aromas. Our Cooking essentials department gathers oils, whole spices, ground blends, and traditional tempering favourites in one inviting corner.',
    highlights: [
      'Everyday cooking oils and kitchen fats',
      'Whole spices, seeds, and aromatic pods',
      'Essential seasonings for daily tempering',
    ],
    imageSrc: '/images/dept-cooking.webp',
    imageAlt:
      'Golden cooking oil in a glass cruet beside small brass and cream bowls filled with turmeric, cardamom, mustard seeds, and dried red chillies.',
    accent: 'tomato',
  },
  {
    id: 'snacks',
    slug: 'snacks',
    number: '05',
    name: 'Snacks',
    shortLabel: 'Tea-time & family bites',
    summary:
      'Crisp savoury classics, roasted nuts, and light bites suited for quiet evenings and shared gatherings.',
    description:
      'Whether welcoming guests or enjoying an afternoon cup of coffee or tea, our Snacks aisle highlights familiar crunchy savouries and comforting everyday nibbles arranged cleanly without visual clutter.',
    highlights: [
      'Traditional crisp savoury classics',
      'Roasted peanuts and lightly spiced mixtures',
      'Everyday tea-time companions for households',
    ],
    imageSrc: '/images/dept-snacks.webp',
    imageAlt:
      'Traditional savoury snacks including golden murukku, banana chips, roasted peanuts, and spiced mixture in cream stoneware bowls.',
    accent: 'mango',
  },
  {
    id: 'home-care',
    slug: 'home-care',
    number: '06',
    name: 'Home care',
    shortLabel: 'Calm, tidy living spaces',
    summary:
      'Thoughtful cleaning essentials and practical household supplies designed to keep homes fresh and cared for.',
    description:
      'Beyond the kitchen, Ashritha Supermarket supports daily upkeep with a neatly structured Home care section focused on straightforward cleaning, laundry, and everyday household maintenance.',
    highlights: [
      'Kitchen and surface cleaning essentials',
      'Practical laundry and linen care',
      'Tidy everyday household tools and brushes',
    ],
    imageSrc: '/images/dept-home-care.webp',
    imageAlt:
      'Unbranded amber glass bottle, folded ivory and sage waffle towels, beechwood scrub brush, bar soap, and eucalyptus sprig on cream tile.',
    accent: 'leaf',
  },
];
