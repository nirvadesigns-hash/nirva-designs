// Site-wide FAQs, grouped. These are read by people and by search engines and
// AI assistants (they become FAQPage structured data), so each answer is plain,
// specific and true. Never add a claim here the studio has not confirmed.
//
// Service-specific questions live with each service in services.ts.

export interface FaqGroup {
  title: string;
  intro?: string;
  faqs: { question: string; answer: string }[];
}

export const faqGroups: FaqGroup[] = [
  {
    title: 'About the studio',
    faqs: [
      {
        question: 'Is Nirva Designs an architect?',
        answer:
          'No. Nirva Designs is a building design studio. In NSW "architect" is a title protected by the Architects Act 2003 and reserved for people registered with the NSW Architects Registration Board. Building designers do much of the same work on residential projects — design, documentation and approvals — and are regulated separately under the Design and Building Practitioners Act. If your project needs a registered architect, we will tell you.',
      },
      {
        question: 'What is the difference between a building designer and an architect?',
        answer:
          'Both design buildings and prepare the drawings councils and builders need. Architects complete a longer registration pathway and are more commonly engaged on large commercial or highly complex work. Building designers focus on residential projects and typically cost less for the same scope. For a new home, a duplex or a childcare centre, either can take the project from concept to construction documentation.',
      },
      {
        question: 'Who will I actually be working with?',
        answer:
          'Nigam Parikh leads every project personally, supported by Vaidehi Patel, our Design Lead, and Riya Sharma, our Junior Designer. The studio is deliberately small, so the person who takes your brief is the person who designs your home.',
      },
      {
        question: 'Where are you based?',
        answer:
          'Our studio is at Suite 3.16, 7 Maitland Place, Norwest NSW 2153, in The Hills. We work across Sydney and north to the Central Coast, Maitland and Newcastle.',
      },
    ],
  },
  {
    title: 'Fees and engagement',
    faqs: [
      {
        question: 'How much does a building designer cost?',
        answer:
          'Fees depend on the size and complexity of the project and on how much of the work you want us to carry. We quote a fixed fee per stage rather than an open-ended hourly rate, so you know the cost of concept design before you commit to it, and the cost of documentation before that stage begins.',
      },
      {
        question: 'When do I pay?',
        answer:
          'In stages, as work is completed — typically on engagement, at the end of concept design, at lodgement of the approval application, and on issue of the construction documentation. You are never asked to pay for a stage before you have seen the one before it.',
      },
      {
        question: 'Is the first conversation free?',
        answer:
          'Yes. The first conversation about your site, your brief, your budget and your timeframe costs nothing and carries no obligation. You will get an honest view of whether the project is feasible before any money changes hands.',
      },
      {
        question: 'What other costs should I budget for?',
        answer:
          'Beyond design fees, a typical residential project also carries council or certifier application fees, a survey, a BASIX and NatHERS assessment, structural engineering, and depending on the site, reports such as stormwater, bushfire, flood, acoustic or traffic. We tell you which of these your site needs before you start, so the budget is not revised upward later.',
      },
    ],
  },
  {
    title: 'Approvals and timing',
    faqs: [
      {
        question: 'How long does the whole process take?',
        answer:
          'As a guide for a new home: 4 to 8 weeks for concept and design development, then approval — a Complying Development Certificate is often issued within weeks, while a council Development Application commonly takes 3 to 6 months. Construction documentation runs 4 to 6 weeks and can overlap the approval. Construction itself is usually 10 to 14 months.',
      },
      {
        question: 'What is the difference between a DA and a CDC?',
        answer:
          'A Complying Development Certificate (CDC) is a fast-track approval issued by a private certifier when the design meets a fixed set of state-wide standards. A Development Application (DA) is assessed by your council against its own planning controls, takes longer and involves neighbour notification, but allows designs that do not fit the CDC standards. We recommend the pathway that suits your site and your design, not whichever is quicker to prepare.',
      },
      {
        question: 'Can you guarantee my project will be approved?',
        answer:
          'No one honestly can. What we can do is assess your site against the planning controls before design begins, tell you plainly where the risks are, and design to meet the controls or make a considered case where a variation is justified.',
      },
      {
        question: 'Do you deal with the council for me?',
        answer:
          'Yes. We prepare and lodge the application, coordinate the consultants whose reports it requires, respond to council or certifier requests for information, and keep you informed at each step.',
      },
    ],
  },
  {
    title: 'What you receive',
    faqs: [
      {
        question: 'What drawings do I actually get?',
        answer:
          'At concept stage: site plan, floor plans and elevations, with 3D views so you can see the house before it is built. For approval: the full application set, including shadow diagrams, notifications and the consultant reports your site requires. For construction: dimensioned plans, sections, elevations, electrical and joinery layouts, window and door schedules, and the details a builder needs to price and build accurately.',
      },
      {
        question: 'Can I take your drawings to any builder?',
        answer:
          'Yes. The documentation is yours and is prepared so that multiple builders can price the same scope and you can compare quotes on a like-for-like basis. We are not tied to any builder and receive no commission from one.',
      },
      {
        question: 'Do you do 3D views?',
        answer:
          'Yes, as part of concept design. Being able to walk through the house before it is built is what makes it possible to change it cheaply — on screen rather than on site.',
      },
      {
        question: 'Do you stay involved during construction?',
        answer:
          'As much as you want us to. Some clients take the documentation to their builder and manage it from there. Others ask us to help compare quotes, answer the builder’s questions and keep an eye on the design intent as the house goes up.',
      },
    ],
  },
  {
    title: 'Your site and your home',
    faqs: [
      {
        question: 'Is my block suitable for what I have in mind?',
        answer:
          'That depends on zoning, lot size and width, slope, easements, and any flood, bushfire or heritage constraints. We check all of it before design begins, and we will tell you if the answer is no — before you have spent money finding out.',
      },
      {
        question: 'Should I renovate or knock down and rebuild?',
        answer:
          'It comes down to the condition of the existing structure, how much of the current layout actually suits you, and what the planning controls allow. Extensive renovations that move structure and services can approach the cost of a new home without the same result. We compare both options for your house early, so the decision is made on numbers rather than instinct.',
      },
      {
        question: 'Can you work with a design style I have in mind?',
        answer:
          'Yes. Clients come to us with everything from Hamptons and modern coastal to contemporary and more traditional styles. The style is yours to choose; our job is to make it work on your block, within your budget and within the planning controls.',
      },
      {
        question: 'Do you design for sloping or difficult sites?',
        answer:
          'Yes. Narrow lots, corner blocks, sloping sites and battle-axe blocks are common in the areas we work in, and a constrained site often produces a more interesting home than a flat rectangle does.',
      },
    ],
  },
];

// Flattened, for the FAQ structured data and the home page block.
export const allFaqs = faqGroups.flatMap((g) => g.faqs);
