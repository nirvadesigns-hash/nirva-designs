// Single source of truth for business details. Everything marked TODO must be
// confirmed before launch — these values feed the header, footer, contact page
// and the structured data that Google and AI assistants read.

export const site = {
  name: 'Nirva Designs',
  legalName: 'Nirva Designs Pty Ltd', // TODO: confirm registered entity name
  tagline: 'Designs for better living',
  url: 'https://www.nirvadesigns.com.au', // TODO: final domain (also in astro.config.mjs)
  description:
    'Nirva Designs is a Sydney building design studio creating considered custom homes, duplexes, townhouses, childcare centres and interiors — from feasibility and approvals through to construction.',
  phone: '(02) 0000 0000', // TODO
  phoneHref: '+61200000000', // TODO: E.164 format, no spaces
  email: 'studio@nirvadesigns.com.au', // TODO
  address: {
    street: 'Level 1, 00 Example Street', // TODO
    suburb: 'Sydney', // TODO
    state: 'NSW',
    postcode: '2000', // TODO
    country: 'AU',
  },
  geo: { lat: -33.8688, lng: 151.2093 }, // TODO: studio coordinates
  hours: 'Mon–Fri 8:30am–5:30pm',
  abn: '00 000 000 000', // TODO
  founded: 2015, // TODO
  // TODO: add real credentials, e.g. 'Registered Design Practitioner (NSW) DEP000000',
  // 'Member, Building Designers Association of Australia'. Do NOT use the word
  // "architect" — it is a protected title in NSW for registered architects only.
  credentials: [] as string[],
  // Suburbs / regions you want to rank for. Keep to places you genuinely serve.
  areasServed: [
    'Greater Sydney',
    'Inner West',
    'Eastern Suburbs',
    'North Shore',
    'Northern Beaches',
    'Hills District',
    'St George',
    'Sutherland Shire',
    'Western Sydney',
    'Canterbury-Bankstown',
  ],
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
