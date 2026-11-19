import type { SectorValue } from './site';

export interface Service {
  slug: string;
  sector: SectorValue;
  name: string;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  cardText: string;
  offer: { title: string; text: string }[];
  considerations: { title: string; text: string }[];
  faqs: { question: string; answer: string }[];
}

// Wording note: Nirva Designs is a building design practice. "Architect" is a
// protected title in NSW (Architects Act 2003), so it is never used to describe
// the studio or its services.
export const services: Service[] = [
  {
    slug: 'custom-home-design',
    sector: 'residential',
    name: 'Custom Home Design',
    navLabel: 'Custom Homes',
    seoTitle: 'Custom Home Design Sydney | New Homes, Knockdown Rebuilds & Renovations',
    seoDescription:
      'Sydney building design studio creating custom homes, knockdown rebuilds, renovations and extensions. From site analysis and concept to DA/CDC approval and documentation.',
    eyebrow: 'Custom Homes',
    headline: 'Custom home design, shaped around you.',
    intro:
      'New homes, knockdown rebuilds, renovations and extensions across Sydney. Each home responds to its site, its light and the life that will happen there, and we take it from the first conversation through approvals and construction documentation.',
    cardText: 'Homes designed around your lifestyle, your site and the way you want to live.',
    offer: [
      {
        title: 'Site analysis & feasibility',
        text: 'We review zoning, planning controls, orientation, easements and council history before you commit, so you know what the site allows.',
      },
      {
        title: 'Concept design',
        text: 'Sketches, plans and 3D views that let you walk through your home before it is built. We refine them with you until the layout, light and materials feel right.',
      },
      {
        title: 'Design development',
        text: 'Layouts, elevations, materials and details are resolved, and consultants such as the surveyor, engineer and BASIX assessor are coordinated.',
      },
      {
        title: 'DA & CDC approvals',
        text: 'We choose the fastest approval pathway that suits your site, then prepare and manage the application through to approval.',
      },
      {
        title: 'Construction documentation',
        text: 'Detailed drawings let builders price accurately and build the home the way it was designed, with fewer variations.',
      },
      {
        title: 'Builder & tender support',
        text: 'We help you compare quotes and stay available to answer design questions once construction starts.',
      },
    ],
    considerations: [
      {
        title: 'Knockdown rebuild or renovate?',
        text: 'It depends on the condition of the existing house, heritage controls, and how much of the current structure suits the new layout. We compare both options on cost and outcome early.',
      },
      {
        title: 'DA or Complying Development?',
        text: 'Many single dwellings can be approved as Complying Development (CDC) in weeks rather than months if they meet the standard controls. Where the design needs more flexibility, a DA is the better route.',
      },
      {
        title: 'Designing for Sydney’s climate',
        text: 'Northern light, cross-ventilation, shading and thermal mass reduce running costs and make a home more comfortable all year. Every design is checked against BASIX requirements.',
      },
    ],
    faqs: [
      {
        question: 'How much does custom home design cost in Sydney?',
        answer:
          'Fees depend on the size, complexity and scope of services. After an initial conversation we provide a clear, fixed-fee proposal for each stage, so you know your design costs up front.',
      },
      {
        question: 'How long does it take to design and approve a new home?',
        answer:
          'Concept design usually takes 4–8 weeks. A CDC approval can take a few weeks, while a council DA commonly takes 3–6 months depending on the council and the complexity of the proposal.',
      },
      {
        question: 'Do you design renovations and extensions as well as new homes?',
        answer:
          'Yes. We design alterations and additions, first-floor additions, rear extensions and full renovations, as well as new homes and knockdown rebuilds.',
      },
      {
        question: 'Which areas of Sydney do you work in?',
        answer:
          'We work across Greater Sydney, including the Hills District, North West, Western Sydney, Inner West, North Shore, St George and Sutherland Shire.',
      },
    ],
  },
  {
    slug: 'duplex-townhouse-design',
    sector: 'duplex-townhouses',
    name: 'Duplex & Townhouse Design',
    navLabel: 'Duplex & Townhouses',
    seoTitle: 'Duplex & Townhouse Design Sydney | Dual Occupancy Design & Approvals',
    seoDescription:
      'Duplex, dual occupancy and townhouse design in Sydney. Feasibility and yield studies, DA and CDC approvals, and homes designed to sell or to live in.',
    eyebrow: 'Duplex & Townhouses',
    headline: 'Development design that works on paper and on the street.',
    intro:
      'Dual occupancies, duplexes, manor houses and townhouses for owner-builders, families, investors and builders. We balance yield, buildability and design quality so the project stacks up, gets approved and sells.',
    cardText: 'Thoughtful design for dual occupancies, townhouses and residential development.',
    offer: [
      {
        title: 'Yield & feasibility studies',
        text: 'We test your site against the planning controls to find out how many dwellings, how much floor area and which approval pathway you can achieve.',
      },
      {
        title: 'Subdivision-ready planning',
        text: 'Layouts planned for Torrens or strata subdivision, with separate services, private open space, parking and access resolved from day one.',
      },
      {
        title: 'DA & CDC approvals',
        text: 'Complying Development under the Low Rise Housing Diversity Code where the site qualifies, or a carefully argued DA where it does not.',
      },
      {
        title: 'Design that sells',
        text: 'Street presence, natural light, practical floor plans and durable materials are what buyers and valuers look for.',
      },
      {
        title: 'Cost-conscious documentation',
        text: 'Repeatable details, efficient structure and clear drawings keep construction costs predictable.',
      },
      {
        title: 'Consultant coordination',
        text: 'We manage the surveyor, engineers, BASIX, landscape and certifier so you have one point of contact.',
      },
    ],
    considerations: [
      {
        title: 'Is my block suitable for a duplex?',
        text: 'Lot width, lot size, zoning, frontage, slope and any flood or bushfire constraints all matter. NSW housing reforms have widened where dual occupancies are permitted, so it is worth checking even if your site was ruled out before.',
      },
      {
        title: 'Side-by-side or front-and-back?',
        text: 'Side-by-side duplexes suit wider lots and usually sell well as two separate homes. Front-and-back layouts can work on narrower, deeper sites. We test both.',
      },
      {
        title: 'Live in one, sell or rent the other',
        text: 'Many clients keep one dwelling and sell or lease the second. We design each home to stand on its own for resale.',
      },
    ],
    faqs: [
      {
        question: 'What is the minimum lot size for a duplex in Sydney?',
        answer:
          'It depends on the council and the approval pathway, and recent NSW housing reforms have changed the minimums in many low-density zones. We confirm the exact controls for your address in a feasibility check.',
      },
      {
        question: 'Can a duplex be approved as Complying Development (CDC)?',
        answer:
          'Often, yes. If the site and design meet the standards of the Low Rise Housing Diversity Code, a dual occupancy can be approved as a CDC by a private certifier, which is usually much faster than a council DA.',
      },
      {
        question: 'How long does a duplex project take?',
        answer:
          'As a guide: 2–3 months for design, anywhere from a few weeks (CDC) to several months (DA) for approval, and 10–14 months for construction. Subdivision is completed after construction.',
      },
      {
        question: 'Do you design townhouse developments?',
        answer:
          'Yes. We design townhouse, terrace and manor house developments, including feasibility and yield studies to help you decide whether to buy a site.',
      },
    ],
  },
  {
    slug: 'childcare-centre-design',
    sector: 'childcare',
    name: 'Childcare Centre Design',
    navLabel: 'Childcare Centres',
    seoTitle: 'Childcare Centre Design Sydney | Early Learning Centre Design & DA',
    seoDescription:
      'Childcare and early learning centre design in Sydney. Site feasibility, centre planning, DA approvals and fit-outs designed around the NSW Child Care Planning Guideline.',
    eyebrow: 'Childcare Centres',
    headline: 'Early learning centres full of light and play.',
    intro:
      'Purpose-built and converted childcare and early learning centres across Sydney for operators, investors and landowners. Each centre is planned around the regulations, the neighbours and, most of all, the children.',
    cardText: 'Purpose-built and converted early learning centres, from site feasibility to fit-out.',
    offer: [
      {
        title: 'Site due diligence',
        text: 'Before you buy or lease, we assess zoning, site area, access, parking, acoustic and contamination risks, and the likely number of places.',
      },
      {
        title: 'Centre planning',
        text: 'Room layouts, age-group mixes, amenities and circulation planned around the Education and Care Services National Regulations and the NSW Child Care Planning Guideline.',
      },
      {
        title: 'Outdoor play environments',
        text: 'Outdoor play spaces with shade, natural materials and clear supervision lines, coordinated with landscape designers.',
      },
      {
        title: 'DA approvals',
        text: 'We coordinate traffic, acoustic, plan of management and other consultant reports into a complete DA that councils can assess efficiently.',
      },
      {
        title: 'Conversions & fit-outs',
        text: 'Existing houses and commercial buildings converted into centres, including interior fit-outs and joinery.',
      },
      {
        title: 'Service approval support',
        text: 'Drawings and documentation that support the operator’s service approval application.',
      },
    ],
    considerations: [
      {
        title: 'How many places will the site support?',
        text: 'Numbers are driven by unencumbered indoor space (3.25 m² per child) and outdoor space (7 m² per child) under the National Regulations, as well as parking, traffic and acoustic limits set by council.',
      },
      {
        title: 'New build or conversion?',
        text: 'Converting an existing building can be faster and cheaper, but only if the structure, access and outdoor area suit. We assess both.',
      },
      {
        title: 'Neighbour and acoustic impacts',
        text: 'Most councils focus on noise, traffic and privacy. Planning outdoor areas, fencing and drop-off zones carefully from the start makes approval smoother.',
      },
    ],
    faqs: [
      {
        question: 'How much space does a childcare centre need per child in NSW?',
        answer:
          'The Education and Care Services National Regulations require at least 3.25 m² of unencumbered indoor space and 7 m² of unencumbered outdoor space per child. Councils and the NSW Child Care Planning Guideline add further requirements for parking, acoustics and site design.',
      },
      {
        question: 'How long does DA approval for a childcare centre take?',
        answer:
          'Commonly 4–9 months depending on the council, the number of places and whether the proposal goes to a planning panel. A thorough feasibility and pre-lodgement meeting reduces delays.',
      },
      {
        question: 'Can you check a site before we buy or lease it?',
        answer:
          'Yes. A feasibility study sets out the planning pathway, likely number of places, key risks and an indicative layout, so you can decide before you commit.',
      },
      {
        question: 'Do you work with operators as well as developers?',
        answer:
          'Yes. We work with independent operators, childcare groups, investors and landowners, and we plan around the operator’s educational philosophy.',
      },
    ],
  },
  {
    slug: 'interior-design',
    sector: 'interiors',
    name: 'Interior Design',
    navLabel: 'Interiors',
    seoTitle: 'Interior Design Sydney | Kitchens, Joinery & Finishes for New Homes',
    seoDescription:
      'Interior design for new homes and renovations in Sydney: kitchens, bathrooms, joinery, materials and finishes that carry the design through the whole home.',
    eyebrow: 'Interiors',
    headline: 'Interiors that carry the design all the way through.',
    intro:
      'Material, joinery and spatial decisions made alongside the building design, not added at the end. The result is a home where the kitchen, bathrooms, storage and finishes feel like they belong to the same idea.',
    cardText: 'Material, joinery and spatial decisions that carry the design through the home.',
    offer: [
      {
        title: 'Materials & finishes',
        text: 'A cohesive palette of floors, walls, stone, tiles and hardware, selected for durability as well as beauty.',
      },
      {
        title: 'Kitchens',
        text: 'Layouts, joinery, appliances and lighting planned around how you cook, gather and store.',
      },
      {
        title: 'Bathrooms & laundries',
        text: 'Calm, practical wet areas with tiling set-outs, fixtures and storage documented for the builder.',
      },
      {
        title: 'Custom joinery',
        text: 'Wardrobes, studies, living room joinery and built-in storage drawn in detail for accurate pricing.',
      },
      {
        title: 'Lighting & electrical plans',
        text: 'Layered lighting and power positions that suit how each room is used.',
      },
      {
        title: 'Selections schedule',
        text: 'A clear schedule of every finish and fixture, so builders price accurately and nothing is left to chance.',
      },
    ],
    considerations: [
      {
        title: 'Start interiors early',
        text: 'Deciding joinery, kitchen and lighting during design development avoids costly changes on site and gives builders accurate information to price.',
      },
      {
        title: 'Spend where you touch',
        text: 'Benchtops, handles, taps and flooring are used every day. We focus the budget where it makes the biggest difference.',
      },
      {
        title: 'Designed to age well',
        text: 'Natural, durable materials and timeless detailing keep a home feeling current for decades, not just a season.',
      },
    ],
    faqs: [
      {
        question: 'Can you design interiors for a home you did not design?',
        answer:
          'Yes. We take on interior design for new builds and renovations designed by others, as well as for our own projects.',
      },
      {
        question: 'When should interior design start?',
        answer:
          'Ideally during design development, before construction documentation is finalised, so joinery, lighting and finishes are included in the builder’s price.',
      },
      {
        question: 'Do you provide a selections schedule for the builder?',
        answer:
          'Yes. Every finish, fixture and fitting is documented in a selections schedule and on the drawings.',
      },
    ],
  },
];

export const serviceBySector = (sector: string) => services.find((s) => s.sector === sector);
