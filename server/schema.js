// Describes everything the CMS can edit. The admin panel builds its forms from
// this, and the server uses it to clean whatever is saved, so the public site
// always receives content in the shape it expects.
const f = (type, label, extra = {}) => ({ type, label, ...extra });
const text = (label, help) => f('text', label, { help });
const area = (label, help) => f('textarea', label, { help });
const lines = (label) => f('lines', label, { help: 'One per line.' });
const bool = (label) => f('bool', label);
const list = (label, titleKey, fields) => f('list', label, { titleKey, fields });
const group = (label, fields) => f('group', label, { fields });

const ACCENT = 'Wrap words in **double stars** to highlight them.';
const LINKS = 'Make a link with [words](/contact) or [words](https://example.com).';
const VIDEO = 'Paste a YouTube or Vimeo link, or upload an MP4/WebM file.';

const heading = {
  eyebrow: text('Small line above the heading'),
  heading: area('Heading', ACCENT),
};
const button = {
  buttonLabel: text('Button text', 'Leave empty for no button.'),
  buttonTo: text('Button link', 'For example /contact'),
};

export const SECTION_TYPES = {
  text: { label: 'Text block', fields: { ...heading, text: area('Text', LINKS), ...button } },
  video: { label: 'Video', fields: { ...heading, text: area('Text', LINKS), video: f('video', 'Video', { help: VIDEO }) } },
  image: { label: 'Image', fields: { ...heading, image: f('image', 'Image'), alt: text('Describe the image (for accessibility)'), text: area('Caption', LINKS) } },
  pageHead: { label: 'Page heading', fields: { ...heading, text: area('Text', LINKS), ...button } },
  hero: { label: 'Hero banner', fields: { headline: text('Headline'), script: text('Handwritten line'), name: text('Name'), tagline: text('Tagline') } },
  intro: {
    label: 'Introduction',
    fields: {
      ...heading,
      text: area('Text', LINKS),
      badges: list('Extra badges', 'code', { code: text('Short code'), label: area('Label'), title: text('Hover text') }),
    },
  },
  services: { label: 'Services (from the Services list)', fields: { detailed: bool('Show the long descriptions') } },
  work: { label: 'Work grid (from the Projects list)', fields: {} },
  workList: { label: 'Work with filters (from the Projects list)', fields: { ...heading, text: area('Text', LINKS), filters: lines('Filter buttons') } },
  reviews: { label: 'Reviews and scrolling strip', fields: { centered: bool('Centre the review') } },
  faqs: { label: 'Questions (from the FAQs list)', fields: heading },
  aboutStory: { label: 'Education, skills and timeline', fields: {} },
  contactInfo: { label: 'Contact details', fields: heading },
};

const page = (label) => f('sections', label);
const ICONS = ['camera', 'spark', 'hand', 'phone', 'brain', 'glasses', 'tv', 'keyboard', 'cursor'];

export const SCHEMA = {
  pages: group('Pages', {
    home: page('Home page'),
    about: page('About page'),
    work: page('My Work page'),
    services: page('What I Do page'),
    contact: page('Contact page'),
  }),
  caseStudies: list('Projects', 'title', {
    title: text('Title'),
    slug: f('slug', 'Web address name', { help: 'Used in the link: /case-study/this-name' }),
    client: text('Client'),
    image: f('image', 'Cover image', { help: 'Leave empty to use the built-in artwork.' }),
    video: f('video', 'Project video', { help: VIDEO }),
    categories: lines('Categories'),
    filterKey: text('Filter', 'Must match one of the filter buttons on the My Work page.'),
    year: text('Year'),
    role: text('Role'),
    tools: lines('Tools'),
    summary: area('Overview'),
    challenge: area('Challenge'),
    solution: area('Execution and workflow'),
    deliverables: lines('Key deliverables'),
    gridClass: f('select', 'Tile shape', {
      options: ['tile_feature', 'tile_top_right', 'tile_mid_right', 'tile_tall_left', 'tile_wide_right', 'tile_full'],
      default: 'tile_full',
    }),
    tint: f('color', 'Hover colour', { default: '#004e89' }),
  }),
  services: list('Services', 'title', {
    title: text('Title'),
    id: f('slug', 'Link name', { help: 'Used in the link: /services#this-name' }),
    iconType: f('select', 'Icon', { options: ICONS, default: 'camera' }),
    description: area('Short description'),
    details: area('Long description'),
    tags: lines('Tags'),
  }),
  reviews: list('Reviews', 'name', { name: text('Name'), role: text('Role'), quote: area('Quote') }),
  faqs: list('FAQs', 'q', { q: text('Question'), a: area('Answer') }),
  timeline: list('Timeline', 'title', {
    period: text('Period'), title: text('Title'), description: area('Description'), current: bool('Current role'),
  }),
  skills: list('Skills', 'name', { name: text('Skill'), tool: text('Tool') }),
  tools: list('Software', 'name', { code: text('Short code'), name: text('Name'), role: area('What it is used for') }),
  marquee: list('Scrolling strip', 'label', { label: text('Label'), sub: text('Small text') }),
  nav: list('Menu', 'label', {
    label: text('Label'), to: text('Link'),
    subLinks: list('Sub-links', 'label', { label: text('Label'), to: text('Link') }),
  }),
  funFacts: lines('Fun facts'),
  footer: group('Footer and form', {
    ...heading,
    messagePlaceholder: text('Message box hint'),
    buttonLabel: text('Send button text'),
    experience: lines('Experience column'),
    skills: lines('Tools and skills column'),
    legal: text('Copyright line'),
  }),
  site: group('Contact details', {
    fullName: text('Full name'), brandScript: text('Logo text'),
    phone: text('Phone'), email: text('Public email address'),
    addressLine1: text('Address line 1'), addressLine2: text('Address line 2'),
    education: group('Education', {
      degree: text('Degree'), university: text('University'), years: text('Years'), gpa: text('GPA'),
    }),
    showRatingWidget: bool('Show the floating client rating badge'),
  }),
};

const str = (v, max) => (typeof v === 'string' || typeof v === 'number' ? String(v).slice(0, max) : '');
const slugify = (v) => str(v, 200).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
const arr = (v, max) => (Array.isArray(v) ? v.slice(0, max) : []);
const media = (v) => {
  const s = str(v, 1000).trim();
  return /^(https:\/\/|\/uploads\/)/i.test(s) ? s : '';
};

function cleanFields(fields, value) {
  const src = value && typeof value === 'object' ? value : {};
  return Object.fromEntries(Object.entries(fields).map(([k, field]) => [k, clean(field, src[k])]));
}

function uniqueSlugs(items, key, titleKey) {
  const seen = new Set();
  for (const item of items) {
    const base = item[key] || slugify(item[titleKey]) || 'item';
    let slug = base;
    for (let n = 2; seen.has(slug); n += 1) slug = `${base}-${n}`;
    seen.add(slug);
    item[key] = slug;
  }
  return items;
}

export function clean(field, value) {
  switch (field.type) {
    case 'text': return str(value, 1000);
    case 'textarea': return str(value, 20000);
    case 'bool': return value === true;
    case 'slug': return slugify(value);
    case 'select': return field.options.includes(value) ? value : field.default;
    case 'color': return /^#[0-9a-f]{6}$/i.test(value) ? value : field.default;
    case 'image':
    case 'video': return media(value);
    case 'lines': return arr(value, 100).map((v) => str(v, 1000).trim()).filter(Boolean);
    case 'group': return cleanFields(field.fields, value);
    case 'list': {
      const items = arr(value, 200).map((v) => cleanFields(field.fields, v));
      const slugKey = Object.keys(field.fields).find((k) => field.fields[k].type === 'slug');
      return slugKey ? uniqueSlugs(items, slugKey, field.titleKey) : items;
    }
    case 'sections':
      return uniqueSlugs(
        arr(value, 60)
          .filter((s) => s && Object.hasOwn(SECTION_TYPES, s.type))
          .map((s) => ({
            id: slugify(s.id), type: s.type, visible: s.visible !== false,
            ...cleanFields(SECTION_TYPES[s.type].fields, s),
          })),
        'id', 'type'
      );
    default: throw new Error(`Unknown field type: ${field.type}`);
  }
}

export const cleanContent = (value) => cleanFields(SCHEMA, value);
