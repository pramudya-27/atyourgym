import type { MediaKey } from './media';

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/#home', sectionId: 'home' },
  { label: 'About Us', href: '/#about', sectionId: 'about' },
  { label: 'Facilities', href: '/#facilities', sectionId: 'facilities' },
  { label: 'Locations', href: '/#locations', sectionId: 'locations' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/#contact', sectionId: 'contact' },
];

export const SITE_META = {
  brandName: 'AT YOUR GYM',
  tagline: 'Strength & Fitness',
  siteUrl: 'https://atyourgym.example', // Replace with production domain before launch
  addressPlaceholder: '[Gym address]',
  whatsappPlaceholder: '[WhatsApp number]',
  emailPlaceholder: '[Business email]',
  hoursPlaceholder: '[Opening hours]',
  instagramPlaceholder: '[Instagram handle]',
  copyright: `© ${new Date().getFullYear()} AT YOUR GYM. Frontend UI/UX prototype — pending final client business data.`,
};

export interface BenefitItem {
  index: string;
  title: string;
  description: string;
  icon: 'dumbbell' | 'pulse' | 'directions_run' | 'verified';
}

export const BENEFITS: BenefitItem[] = [
  {
    index: '01',
    title: 'Strength & Free Weights',
    description:
      'Dedicated power racks, competition benches, and calibrated free-weight stations organized for uninterrupted progression.',
    icon: 'dumbbell',
  },
  {
    index: '02',
    title: 'Cardio & Endurance',
    description:
      'Modern treadmills, rowers, and conditioning bikes spaced cleanly for steady-state work and high-output intervals.',
    icon: 'pulse',
  },
  {
    index: '03',
    title: 'Functional Training Turf',
    description:
      'Open movement lanes equipped with kettlebells, sleds, and mobility tools built for athletic versatility.',
    icon: 'directions_run',
  },
  {
    index: '04',
    title: 'Disciplined Floor Standards',
    description:
      'Consistent equipment care, clear sightlines, and a complimentary first visit so you can test the space at your pace.',
    icon: 'verified',
  },
];

export interface FacilityItem {
  id: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  imageKey: MediaKey;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'strength',
    title: 'Strength Training',
    category: 'Resistance Floor',
    description:
      'Free weights, power racks, competition benches, and progressive resistance stations built for foundational strength.',
    highlights: ['Barbell & dumbbell zones', 'Squat racks & benches'],
    imageKey: 'facilityStrength',
  },
  {
    id: 'cardio',
    title: 'Cardio Training',
    category: 'Conditioning',
    description:
      'Treadmills, rowers, and conditioning bikes arranged for aerobic capacity building and interval work.',
    highlights: ['Endurance stations', 'Clean ventilation & sightlines'],
    imageKey: 'facilityCardio',
  },
  {
    id: 'functional',
    title: 'Functional Training',
    category: 'Athletic Turf',
    description:
      'Open turf lanes, kettlebells, sleds, and mobility stations designed for full-body athleticism and movement quality.',
    highlights: ['Open turf lanes', 'Kettlebells & mobility tools'],
    imageKey: 'facilityFunctional',
  },
  {
    id: 'classes',
    title: 'Group Fitness Classes',
    category: 'Studio Format',
    description:
      'Structured group conditioning and mobility sessions. Exact class roster and weekly timetable pending client schedule confirmation.',
    highlights: ['Guided small-group energy', 'Schedule: [Opening hours]'],
    imageKey: 'facilityClasses',
  },
];

export const VISIT_INTEREST_OPTIONS = [
  'General Free Trial',
  'Strength Training',
  'Cardio Training',
  'Group Fitness',
  'Explore Gym Facilities',
] as const;

export const REFERRAL_SOURCE_OPTIONS = [
  'Instagram',
  'TikTok',
  'Google Search',
  'Friend / Referral',
  'Other',
] as const;

export const CONTACT_SUBJECT_OPTIONS = [
  'General Inquiry',
  'Facilities Information',
  'Classes Information',
  'Location Information',
  'Partnership',
  'Other',
] as const;

export interface LocationItem {
  id: string;
  slotLabel: string;
  name: string;
  address: string;
  hours: string;
  whatsapp: string;
  imageKey: MediaKey;
  zones: string[];
}

export const LOCATIONS: LocationItem[] = [
  {
    id: 'branch-01',
    slotLabel: 'Location Slot 01',
    name: 'AT YOUR GYM — Central Flagship (Placeholder)',
    address: '[Gym address]',
    hours: '[Opening hours]',
    whatsapp: '[WhatsApp number]',
    imageKey: 'locationBranch',
    zones: ['Strength', 'Cardio', 'Functional Turf', 'Classes'],
  },
  {
    id: 'branch-02',
    slotLabel: 'Location Slot 02',
    name: 'AT YOUR GYM — South District (Placeholder)',
    address: '[Gym address]',
    hours: '[Opening hours]',
    whatsapp: '[WhatsApp number]',
    imageKey: 'aboutInterior',
    zones: ['Strength', 'Cardio', 'Functional Turf'],
  },
  {
    id: 'branch-03',
    slotLabel: 'Location Slot 03',
    name: 'AT YOUR GYM — West Studio (Placeholder)',
    address: '[Gym address]',
    hours: '[Opening hours]',
    whatsapp: '[WhatsApp number]',
    imageKey: 'facilityFunctional',
    zones: ['Strength', 'Group Fitness'],
  },
];

export type HighlightType =
  | 'Article'
  | 'Event'
  | 'News'
  | 'Community'
  | 'Challenge';

export const HIGHLIGHT_TYPES: HighlightType[] = [
  'Article',
  'Event',
  'News',
  'Community',
  'Challenge',
];

export type BlogCategory =
  | 'Health & Wellness'
  | 'Nutrition'
  | 'Workout & Exercise'
  | 'Healthy Lifestyle'
  | 'Events & Happenings'
  | 'Gym News'
  | 'Community'
  | 'Challenges';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Health & Wellness',
  'Nutrition',
  'Workout & Exercise',
  'Healthy Lifestyle',
  'Events & Happenings',
  'Gym News',
  'Community',
  'Challenges',
];

export interface BlogArticle {
  slug: string;
  title: string;
  contentType: HighlightType;
  category: BlogCategory;
  author: string;
  publishedAt: string;
  readTime: string;
  excerpt: string;
  featured?: boolean;
  statusLabel?: string;
  eventDate?: string;
  eventLocation?: string;
  imageKey: MediaKey;
  body: Array<
    | { type: 'p'; text: string }
    | { type: 'h2'; text: string }
    | { type: 'quote'; text: string }
    | { type: 'ul'; items: string[] }
  >;
}

/**
 * Local demonstration Highlights & Blog collection structured to match future FastAPI + MySQL CMS payloads.
 * Supports mixed content types: Articles, Events, News, Community recaps, and Challenges.
 */
export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'structuring-progressive-overload-without-burning-out',
    title: 'Structuring Progressive Overload Without Burning Out',
    contentType: 'Article',
    category: 'Workout & Exercise',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-12-20',
    readTime: '5 min read',
    featured: true,
    excerpt:
      'How to pace weekly volume, track movement quality, and build sustainable strength blocks across your training year.',
    imageKey: 'blogFeatured',
    body: [
      {
        type: 'p',
        text: 'Progressive overload is the foundation of strength training, yet adding weight every single week without regard for recovery is the fastest path to plateaus and fatigue. Long-term progress comes from layering deliberate adjustments across load, volume, tempo, and execution.',
      },
      {
        type: 'h2',
        text: '1. Progress Is More Than Weight on the Bar',
      },
      {
        type: 'p',
        text: 'Before loading extra plates, look at bar speed, depth consistency, and rest intervals. Completing the same working weight with cleaner posture and steadier tempo is genuine measurable progress.',
      },
      {
        type: 'h2',
        text: '2. Leave One to Two Reps in Reserve',
      },
      {
        type: 'p',
        text: 'Training every compound set to mechanical failure spikes systemic fatigue and disrupts the rest of your week. Stopping most main sets with one or two solid reps in the tank builds strength while protecting joints and focus.',
      },
      {
        type: 'quote',
        text: 'Strong training blocks are measured across twelve weeks of consistency — not one exhausting Monday session.',
      },
      {
        type: 'h2',
        text: '3. Schedule Planned Deload Weeks',
      },
      {
        type: 'ul',
        items: [
          'Reduce total working sets by roughly 30–40% every fourth to sixth week.',
          'Keep movement patterns sharp using lighter, controlled weights.',
          'Use the extra energy to prioritize sleep, mobility, and aerobic recovery.',
        ],
      },
    ],
  },
  {
    slug: 'practical-protein-and-hydration-habits-around-training',
    title: 'Practical Protein & Hydration Habits Around Training',
    contentType: 'Article',
    category: 'Nutrition',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-12-14',
    readTime: '4 min read',
    excerpt:
      'Simple pre- and post-session fueling habits that support recovery without overcomplicating your week.',
    imageKey: 'blogNutrition',
    body: [
      {
        type: 'p',
        text: 'Effective gym nutrition rarely requires rigid tracking sheets or complicated recipes. Focusing on regular protein servings, balanced carbohydrates, and steady hydration carries almost all the meaningful results.',
      },
      {
        type: 'h2',
        text: 'Keep Plates Balanced and Repeatable',
      },
      {
        type: 'ul',
        items: [
          'Include a reliable lean protein source at every main meal (fish, chicken, eggs, tofu, or tempeh).',
          'Pair workouts with digestible carbohydrates beforehand and whole-food carbs afterward.',
          'Sip water consistently across the day instead of chugging fluids right before lifting.',
        ],
      },
      {
        type: 'p',
        text: 'Choose simple meals you enjoy repeating during busy workweeks. Sustainable fueling beats perfection every single time.',
      },
    ],
  },
  {
    slug: 'why-mobility-warm-ups-improve-every-compound-lift',
    title: 'Why Mobility Warm-Ups Improve Every Compound Lift',
    contentType: 'Article',
    category: 'Health & Wellness',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-12-08',
    readTime: '4 min read',
    excerpt:
      'A focused 8-minute preparation sequence for hips, thoracic spine, and shoulders before touching the barbell.',
    imageKey: 'facilityFunctional',
    body: [
      {
        type: 'p',
        text: 'Rushing directly from a desk chair to a loaded barbell forces joints to compensate for stiffness. A brief, active warm-up restores comfortable range of motion and sharpens coordination before your first working set.',
      },
      {
        type: 'h2',
        text: 'Three Areas to Prime First',
      },
      {
        type: 'ul',
        items: [
          'Thoracic rotation drills to improve overhead and front-rack posture.',
          'Controlled hip openers and glute activation prior to squats and deadlifts.',
          'Two to three progressive empty-bar or light ramp-up sets mirroring your main lift.',
        ],
      },
    ],
  },
  {
    slug: 'building-a-3-day-weekly-routine-you-can-actually-keep',
    title: 'Building a 3-Day Weekly Routine You Can Actually Keep',
    contentType: 'Article',
    category: 'Healthy Lifestyle',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-12-01',
    readTime: '5 min read',
    excerpt:
      'Consistency beats intensity spikes. How to structure three balanced sessions around work and family.',
    imageKey: 'experienceWide',
    body: [
      {
        type: 'p',
        text: 'An ambitious six-day split often collapses after the first demanding week at work. Three well-spaced full-body or upper/lower sessions deliver strong results while leaving real room for rest and life outside the gym.',
      },
      {
        type: 'h2',
        text: 'Anchor Your Sessions on Your Calendar',
      },
      {
        type: 'p',
        text: 'Treat Monday, Wednesday, and Friday — or whichever three days stay most predictable — like fixed appointments. When schedule conflicts appear, shorten the session slightly rather than skipping entirely.',
      },
    ],
  },
  {
    slug: 'zone-2-conditioning-for-strength-athletes',
    title: 'Zone 2 Conditioning for Strength Athletes',
    contentType: 'Article',
    category: 'Workout & Exercise',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-11-22',
    readTime: '4 min read',
    excerpt:
      'Why steady conversational aerobic work speeds up recovery between heavy barbell sets without draining leg strength.',
    imageKey: 'facilityCardio',
    body: [
      {
        type: 'p',
        text: 'Easy aerobic conditioning builds capillary density and heart efficiency, helping your pulse settle faster between hard sets of squats, presses, and pulls.',
      },
      {
        type: 'h2',
        text: 'Keep Easy Days Truly Easy',
      },
      {
        type: 'p',
        text: 'Aim for 25–40 minutes on a treadmill incline, rower, or bike at a pace where you could still speak in full sentences. Place these sessions after upper-body lifts or on non-lifting days.',
      },
    ],
  },
  {
    slug: 'sleep-and-recovery-the-overlooked-half-of-training',
    title: 'Sleep & Recovery: The Overlooked Half of Training',
    contentType: 'Article',
    category: 'Health & Wellness',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-11-12',
    readTime: '4 min read',
    excerpt:
      'Consistent sleep timing does more for strength adaptation and daily energy than any complex recovery gadget.',
    imageKey: 'facilityClasses',
    body: [
      {
        type: 'p',
        text: 'Training creates the stimulus for adaptation, while quality sleep handles repair. Prioritizing a consistent bedtime routine, dim lighting, and a cool room pays dividends across every workout.',
      },
      {
        type: 'quote',
        text: 'No supplement compensates for chronically short nights.',
      },
      {
        type: 'p',
        text: 'Track your sleep window alongside your training log for two weeks and notice how directly rested mornings correlate with confident, focused sessions.',
      },
    ],
  },
  // Demo Highlights items (Event, News, Community, Challenge) — clearly marked placeholders
  {
    slug: 'community-strength-showcase-open-day',
    title: 'Open Floor Community Strength & Mobility Day',
    contentType: 'Event',
    category: 'Events & Happenings',
    author: 'AT YOUR GYM Events Team',
    publishedAt: '2026-12-26',
    readTime: 'Event Highlight',
    featured: true,
    statusLabel: 'Upcoming · Demo',
    eventDate: '[Event date & time]',
    eventLocation: '[Gym address]',
    excerpt:
      'Placeholder event showcase featuring open strength floor orientation, guided mobility warm-ups, and small-group conditioning demos.',
    imageKey: 'facilityClasses',
    body: [
      {
        type: 'p',
        text: 'This is a demonstration Event highlight entry designed to preview how upcoming AT YOUR GYM happenings appear inside the Highlights hub before connecting to the live CMS.',
      },
      {
        type: 'h2',
        text: 'What to Expect (Placeholder Overview)',
      },
      {
        type: 'ul',
        items: [
          'Open floor orientation covering strength racks, cardio stations, and functional turf.',
          'Guided mobility preparation session focused on posture and warm-up quality.',
          'Casual Q&A with floor staff — no booking fee or membership commitment required.',
        ],
      },
      {
        type: 'quote',
        text: 'Event schedule, venue address, and registration details will be updated directly once confirmed by the client.',
      },
    ],
  },
  {
    slug: 'functional-turf-zone-layout-update',
    title: 'Floor Update: Expanded Functional Turf & Mobility Area',
    contentType: 'News',
    category: 'Gym News',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-12-24',
    readTime: 'Club Update',
    featured: true,
    statusLabel: 'News · Demo',
    excerpt:
      'Preview announcement highlighting refreshed station spacing across the open turf lane, kettlebell racks, and mobility recovery corner.',
    imageKey: 'facilityFunctional',
    body: [
      {
        type: 'p',
        text: 'This is a demonstration News highlight showing how facility announcements, equipment updates, and club milestones are presented on AT YOUR GYM.',
      },
      {
        type: 'h2',
        text: 'Key Layout Highlights (Demo)',
      },
      {
        type: 'ul',
        items: [
          'Wider transition lanes connecting free-weight racks to the functional turf.',
          'Dedicated mobility and cool-down mats separated from high-traffic cardio walkways.',
          'Refreshed lighting angles for clear sightlines across every training station.',
        ],
      },
    ],
  },
  {
    slug: 'weekend-conditioning-community-recap',
    title: 'Weekend Conditioning Session: Community Recap & Moments',
    contentType: 'Community',
    category: 'Community',
    author: 'AT YOUR GYM Community',
    publishedAt: '2026-12-18',
    readTime: 'Recap',
    featured: true,
    statusLabel: 'Recap · Demo',
    eventLocation: '[Gym address]',
    excerpt:
      'A snapshot recap demonstrating how community workouts, photo moments, and event wrap-ups can live alongside training articles.',
    imageKey: 'experienceWide',
    body: [
      {
        type: 'p',
        text: 'This is a demonstration Community recap entry illustrating how AT YOUR GYM can publish weekend workout moments, stories, and highlights from club gatherings.',
      },
      {
        type: 'quote',
        text: 'Real event recaps, photography, and community stories will be published here via the Admin CMS.',
      },
      {
        type: 'p',
        text: 'Interested in experiencing the floor firsthand? Use the Free Trial button on the right edge of your screen to submit a complimentary visit preview.',
      },
    ],
  },
  {
    slug: 'consistent-30-day-habit-challenge',
    title: '30-Day Consistency Challenge: Build Your Training Rhythm',
    contentType: 'Challenge',
    category: 'Challenges',
    author: 'AT YOUR GYM Editorial Team',
    publishedAt: '2026-12-10',
    readTime: 'Challenge Guide',
    statusLabel: 'Challenge · Demo',
    eventDate: '[Challenge period]',
    eventLocation: '[Gym address]',
    excerpt:
      'A demonstration community habit challenge focused on showing up steadily, tracking movement quality, and prioritizing recovery.',
    imageKey: 'locationBranch',
    body: [
      {
        type: 'p',
        text: 'This placeholder Challenge highlight shows how seasonal fitness initiatives and habit-building programs can be featured alongside news and articles.',
      },
      {
        type: 'h2',
        text: 'Three Simple Focus Pillars (Demo)',
      },
      {
        type: 'ul',
        items: [
          'Complete 3 purposeful training sessions each week at your own pace.',
          'Add 8 minutes of hip, shoulder, and thoracic mobility before lifting.',
          'Track consistent sleep and daily hydration alongside your workout log.',
        ],
      },
    ],
  },
];

export function formatDisplayDate(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}
