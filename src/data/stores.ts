import type { HelpTopic, StoreEntry } from './site';

export const SAMPLE_STORES: readonly StoreEntry[] = [
  {
    id: 'demo-market-a',
    slug: 'demo-market-a',
    name: 'Demo Market A',
    area: 'Central Neighbourhood',
    areaLabel: 'Sample Area — Central',
    isSample: true,
    badge: 'Sample Store Entry',
    summary:
      'Fictional placeholder entry demonstrating how an Ashritha Supermarket location card appears in our neighbourhood directory.',
    atmosphereNote:
      'Illustrative layout for a bright, calm community store highlighting all six core departments.',
    departmentFocus: [
      'Produce',
      'Rice and pulses',
      'Dairy',
      'Cooking essentials',
      'Snacks',
      'Home care',
    ],
    verificationNotes: {
      address: 'Pending verified street address from client.',
      hours: 'Pending verified opening hours from client.',
      contact: 'Pending verified store phone or support channel.',
      facilities: 'Pending verified in-store facility details.',
      directions: 'Directions link will be added once verified coordinates are supplied.',
    },
  },
  {
    id: 'demo-market-b',
    slug: 'demo-market-b',
    name: 'Demo Market B',
    area: 'Lakeside District',
    areaLabel: 'Sample Area — Lakeside',
    isSample: true,
    badge: 'Sample Store Entry',
    summary:
      'Second fictional placeholder entry showing search and area filtering across multiple Ashritha Supermarket locations.',
    atmosphereNote:
      'Illustrative layout demonstrating consistent brand presentation across multiple neighbourhood stores.',
    departmentFocus: [
      'Produce',
      'Rice and pulses',
      'Dairy',
      'Cooking essentials',
      'Snacks',
      'Home care',
    ],
    verificationNotes: {
      address: 'Pending verified street address from client.',
      hours: 'Pending verified opening hours from client.',
      contact: 'Pending verified store phone or support channel.',
      facilities: 'Pending verified in-store facility details.',
      directions: 'Directions link will be added once verified coordinates are supplied.',
    },
  },
];

export const HELP_TOPICS: readonly HelpTopic[] = [
  {
    id: 'visiting',
    icon: 'map-pin',
    title: 'Planning an in-store visit',
    description:
      'Browse our Store Directory to preview listed locations. Verified street addresses and directions links will be published once supplied by the client.',
  },
  {
    id: 'hours',
    icon: 'clock',
    title: 'Opening hours & timings',
    description:
      'Confirmed store opening hours are intentionally withheld in this preview edition until verified schedules are provided by Ashritha Supermarket.',
  },
  {
    id: 'accessibility',
    icon: 'accessibility',
    title: 'In-store accessibility & assistance',
    description:
      'Information about parking, step-free access, and in-store facilities will be added for each location after client confirmation.',
  },
  {
    id: 'general',
    icon: 'message-square',
    title: 'General brand enquiries',
    description:
      'Official customer support phone numbers and email addresses for Ashritha Supermarket will appear here prior to public launch. This website does not include a submission form.',
  },
];

export const CLIENT_INPUT_CHECKLIST: readonly string[] = [
  'Approved Ashritha Supermarket logo and official brand guidelines',
  'Verified store names, street addresses, and map links',
  'Confirmed opening hours and in-store facilities per location',
  'Verified customer assistance phone numbers and email addresses',
  'Approved corporate copy, department notes, and final privacy policy',
  'Licensed store, produce, and editorial photography with usage rights',
];
