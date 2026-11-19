import { config, collection, fields } from '@keystatic/core';

// Content editor available at /keystatic.
// Local development edits files on disk. In production, set PUBLIC_KEYSTATIC_GITHUB_REPO
// (e.g. "your-username/nirva-designs") so edits are committed to GitHub, which
// triggers an automatic rebuild and deploy.
const githubRepo = import.meta.env.PUBLIC_KEYSTATIC_GITHUB_REPO as `${string}/${string}` | undefined;

const sectorOptions = [
  { label: 'Custom homes', value: 'residential' },
  { label: 'Duplex & Townhouses', value: 'duplex-townhouses' },
  { label: 'Childcare', value: 'childcare' },
  { label: 'Interiors', value: 'interiors' },
];

const seoFields = fields.object(
  {
    title: fields.text({
      label: 'SEO title',
      description: 'Optional. Shown in Google results. Aim for 50–60 characters.',
      validation: { length: { max: 70 } },
    }),
    description: fields.text({
      label: 'SEO description',
      description: 'Optional. Aim for 140–160 characters. Falls back to the summary.',
      multiline: true,
      validation: { length: { max: 170 } },
    }),
  },
  { label: 'Search engine settings' }
);

export default config({
  storage: githubRepo ? { kind: 'github', repo: githubRepo } : { kind: 'local' },
  ui: {
    brand: { name: 'Nirva Designs' },
    navigation: {
      Content: ['projects', 'posts'],
    },
  },
  collections: {
    projects: collection({
      label: 'Projects',
      slugField: 'title',
      path: 'src/content/projects/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'sector', 'suburb', 'year'],
      schema: {
        title: fields.slug({
          name: { label: 'Project name', validation: { isRequired: true } },
          slug: { label: 'URL', description: 'e.g. mosman-courtyard-house' },
        }),
        sector: fields.select({ label: 'Sector', options: sectorOptions, defaultValue: 'residential' }),
        suburb: fields.text({ label: 'Suburb', validation: { isRequired: true } }),
        year: fields.integer({ label: 'Year', validation: { isRequired: true } }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Completed', value: 'completed' },
            { label: 'Under construction', value: 'under-construction' },
            { label: 'Approved', value: 'approved' },
            { label: 'In design', value: 'in-design' },
          ],
          defaultValue: 'completed',
        }),
        summary: fields.text({
          label: 'Summary',
          description: 'One or two sentences. Used on project cards, in Google and by AI search.',
          multiline: true,
          validation: { isRequired: true, length: { max: 240 } },
        }),
        heroImage: fields.image({
          label: 'Main image',
          directory: 'src/assets/projects',
          publicPath: '../../assets/projects/',
          validation: { isRequired: true },
        }),
        heroAlt: fields.text({
          label: 'Main image description (alt text)',
          description: 'Describe the photo, e.g. "Rear elevation of a two-storey brick home opening to a pool".',
          validation: { isRequired: true },
        }),
        gallery: fields.array(
          fields.object({
            image: fields.image({
              label: 'Image',
              directory: 'src/assets/projects',
              publicPath: '../../assets/projects/',
              validation: { isRequired: true },
            }),
            alt: fields.text({ label: 'Alt text', validation: { isRequired: true } }),
            caption: fields.text({ label: 'Caption (optional)' }),
            wide: fields.checkbox({ label: 'Show full width', defaultValue: false }),
          }),
          { label: 'Gallery', itemLabel: (props) => props.fields.alt.value || 'Image' }
        ),
        services: fields.array(fields.text({ label: 'Service' }), {
          label: 'Services provided',
          description: 'e.g. Concept design, DA documentation, Interior design',
          itemLabel: (props) => props.value,
        }),
        facts: fields.object(
          {
            siteArea: fields.text({ label: 'Site area', description: 'e.g. 650 m²' }),
            floorArea: fields.text({ label: 'Floor area', description: 'e.g. 320 m²' }),
            approval: fields.select({
              label: 'Approval pathway',
              options: [
                { label: '—', value: '' },
                { label: 'Development Application (DA)', value: 'DA' },
                { label: 'Complying Development (CDC)', value: 'CDC' },
                { label: 'Land & Environment Court', value: 'LEC' },
              ],
              defaultValue: '',
            }),
            places: fields.text({ label: 'Childcare places', description: 'Childcare only, e.g. 90' }),
            builder: fields.text({ label: 'Builder' }),
            photographer: fields.text({ label: 'Photographer' }),
          },
          { label: 'Project facts' }
        ),
        testimonial: fields.object(
          {
            quote: fields.text({ label: 'Client quote', multiline: true }),
            name: fields.text({ label: 'Client name' }),
          },
          { label: 'Client testimonial (optional)' }
        ),
        featured: fields.checkbox({ label: 'Feature on home page', defaultValue: false }),
        order: fields.integer({ label: 'Sort order', description: 'Lower numbers show first', defaultValue: 100 }),
        draft: fields.checkbox({ label: 'Hide from website (draft)', defaultValue: false }),
        seo: seoFields,
        content: fields.markdoc({
          label: 'Project story',
          description: 'The brief, the site, the design response, the outcome.',
          options: {
            image: { directory: 'src/assets/projects', publicPath: '../../assets/projects/' },
          },
        }),
      },
    }),

    posts: collection({
      label: 'Journal (blog)',
      slugField: 'title',
      path: 'src/content/posts/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['title', 'publishedDate'],
      schema: {
        title: fields.slug({
          name: { label: 'Title', validation: { isRequired: true } },
          slug: { label: 'URL' },
        }),
        publishedDate: fields.date({ label: 'Published', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
        updatedDate: fields.date({ label: 'Last updated (optional)' }),
        category: fields.select({
          label: 'Category',
          options: [
            ...sectorOptions,
            { label: 'Planning & approvals', value: 'planning' },
            { label: 'Design ideas', value: 'design' },
            { label: 'Studio news', value: 'news' },
          ],
          defaultValue: 'planning',
        }),
        excerpt: fields.text({
          label: 'Excerpt',
          description: 'One or two sentences summarising the article. Used in listings, Google and AI search.',
          multiline: true,
          validation: { isRequired: true, length: { max: 240 } },
        }),
        coverImage: fields.image({
          label: 'Cover image',
          directory: 'src/assets/posts',
          publicPath: '../../assets/posts/',
          validation: { isRequired: true },
        }),
        coverAlt: fields.text({ label: 'Cover image alt text', validation: { isRequired: true } }),
        author: fields.text({ label: 'Author', defaultValue: 'Nirva Designs' }),
        faq: fields.array(
          fields.object({
            question: fields.text({ label: 'Question' }),
            answer: fields.text({ label: 'Answer', multiline: true }),
          }),
          {
            label: 'FAQs',
            description: 'Short, direct Q&As at the end of the article. Great for Google and AI answers.',
            itemLabel: (props) => props.fields.question.value || 'Question',
          }
        ),
        draft: fields.checkbox({ label: 'Hide from website (draft)', defaultValue: false }),
        seo: seoFields,
        content: fields.markdoc({
          label: 'Article',
          options: {
            image: { directory: 'src/assets/posts', publicPath: '../../assets/posts/' },
          },
        }),
      },
    }),
  },
});
