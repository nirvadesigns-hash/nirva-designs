// Single source of truth for business details. Everything marked TODO must be
// confirmed before launch — these values feed the header, footer, contact page
// and the structured data that Google and AI assistants read.

export const site = {
  name: 'Nirva Designs',
  legalName: 'Nirva Designs Pty Ltd',
  tagline: 'Designs for better living',
  url: 'https://www.nirvadesigns.com.au', // TODO: final domain (also in astro.config.mjs)
  description:
    'Nirva Designs is a Sydney building design studio creating considered custom homes, duplexes, townhouses, childcare centres and interiors — from feasibility and approvals through to construction.',
  phone: '02 800 NIRVA (64782)',
  phoneHref: '+61280064782', // 02 800 NIRVA spells 8006 4782
  email: 'info@nirvadesigns.com.au',
  address: {
    street: 'Suite 3.16, 7 Maitland Place',
    suburb: 'Norwest',
    state: 'NSW',
    postcode: '2153',
    country: 'AU',
  },
  geo: { lat: -33.729, lng: 150.964 }, // Norwest
  hours: 'Mon–Fri 8:30am–5:30pm',
  founded: 2020,
  // TODO: add real credentials, e.g. 'Registered Design Practitioner (NSW) DEP000000',
  // 'Member, Building Designers Association of Australia'. Do NOT use the word
  // "architect" — it is a protected title in NSW for registered architects only.
  credentials: [] as string[],
  // Where the studio works. Used in the footer, the contact page and the
  // structured data search engines and AI assistants read.
  areasServed: [
    'The Hills',
    'Blacktown & North West',
    'Strathfield',
    'Hornsby',
    'Liverpool',
    'Camden',
    'Campbelltown & Macarthur',
    'Penrith',
    'Central Coast',
    'Maitland',
    'Newcastle',
  ],
  areasNote: "Building somewhere else in NSW? Send us your address and we'll tell you what we can do.",
  social: {
    instagram: '', // TODO: https://www.instagram.com/...
    linkedin: '',
    facebook: '',
    houzz: '',
  },
  // Links to Google Business Profile, Houzz, etc. strengthen entity recognition in AI search.
  sameAs: [] as string[],
  founder: {
    name: 'Nigam Parikh',
    role: 'Founder & Building Designer',
    bio: 'Nigam leads every project personally, from the first site visit through design, approvals and documentation. The focus is design quality and a straightforward client experience: homes and places shaped around light, movement and the way people actually live.', // TODO: review
  },
  // The people a client actually deals with.
  team: [
    { name: 'Vaidehi Patel', role: 'Design Lead' },
    { name: 'Riya Sharma', role: 'Junior Designer' },
  ],
  booking: {
    // Optional: Calendly / Cal.com link for a 15-minute discovery call.
    url: '', // TODO
    label: 'Book a 15-min call',
  },
  // Cloudflare Turnstile *site* key (public). Leave empty to disable.
  turnstileSiteKey: '',
};

export type Site = typeof site;

export const nav = [
  { label: 'Projects', href: '/projects' },
  { label: 'Services', href: '/services' },
  { label: 'Studio', href: '/studio' },
  { label: 'Journal', href: '/journal' },
];

export const sectors = [
  { value: 'residential', label: 'Custom Homes' },
  { value: 'duplex-townhouses', label: 'Duplex & Townhouses' },
  { value: 'childcare', label: 'Childcare' },
  { value: 'interiors', label: 'Interiors' },
] as const;

export type SectorValue = (typeof sectors)[number]['value'];

export const sectorLabel = (value: string) =>
  sectors.find((s) => s.value === value)?.label ?? value;
