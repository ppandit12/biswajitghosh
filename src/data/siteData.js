export const SITE_INFO = {
  brandScript: 'Biswajit',
  fullName: 'Biswajit Ghosh',
  role: 'Video Editor',
  tagline: 'Video Editor · Motion Graphics · AI Artist',
  phone: '+91-6291502325',
  phoneHref: 'tel:+916291502325',
  email: 'biswajittheeditor04@gmail.com',
  emailHref: 'mailto:biswajittheeditor04@gmail.com',
  addressLine1: 'Kolkata, Sonarpur',
  addressLine2: 'Kol-700150, West Bengal, India',
  education: {
    degree: 'Bachelor of Arts in History Honours',
    university: 'Calcutta University',
    years: '2018 – 2021',
    gpa: '6.65',
  },
  aboutSummary:
    'Creative and detail-oriented Video Editor with hands-on experience in political campaigns, news media, and digital content creation. Skilled in video editing, motion graphics, and visual storytelling with a strong understanding of political communication. Seeking an opportunity to contribute my creative expertise, technical skills, and campaign experience to a growth-driven media or political organization.',
};

export const NAV_LINKS = [
  { label: 'HOME', to: '/' },
  { label: 'ABOUT', to: '/about' },
  { label: 'MY WORK', to: '/work' },
  {
    label: 'WHAT I DO',
    to: '/services',
    subLinks: [
      { label: 'Video Editing', to: '/services#video-editing' },
      { label: 'Motion Graphics', to: '/services#motion-graphics' },
      { label: 'Political Campaigns', to: '/services#political-campaigns' },
      { label: 'News & Digital', to: '/services#news-digital' },
      { label: 'AI Artist', to: '/services#ai-artist' },
      { label: 'Design & Photo', to: '/services#design-photo' },
    ],
  },
  { label: 'CONTACT', to: '/contact' },
];

export const FUN_FACTS = [
  'The human brain processes visual stories 60,000 times faster than plain text.',
  'Biswajit completed a B.A. in History Honours at Calcutta University before going full-time into visual storytelling.',
  'A 24fps film timeline means 1,440 individual frames are crafted for every single minute of video.',
  'During high-velocity political campaigns, a 30-second reel can go from raw footage to live broadcast in under 90 minutes.',
  'Combining Premiere Pro, After Effects, and generative AI cuts concept-to-delivery time in half.',
  'Sound design accounts for over 50% of how emotional a political or documentary cut feels.',
  'J-cuts and L-cuts are the secret behind invisible, seamless dialogue pacing in news media.',
  'History Honours training gives Biswajit an edge in structuring narrative arcs and political context.',
  'Every frame in a campaign film is graded to evoke trust, energy, and regional authenticity.',
];

export const SERVICES = [
  {
    id: 'video-editing',
    title: 'VIDEO EDITING',
    iconType: 'camera',
    description:
      'Narrative pacing, multicam cuts, and high-retention edits for political campaigns, news media, and digital.',
    tags: ['PREMIERE PRO', 'RHYTHMIC CUTS', 'COLOR & SOUND'],
    details:
      'From long-form documentary stories to high-energy 30-second campaign reels, every timeline is structured for maximum emotional retention and crystal-clear narrative flow in Adobe Premiere Pro.',
  },
  {
    id: 'motion-graphics',
    title: 'MOTION GRAPHICS',
    iconType: 'spark',
    description:
      'Dynamic kinetic typography, lower thirds, and broadcast packages built to command attention.',
    tags: ['AFTER EFFECTS', 'KINETIC TYPE', 'TITLE PACKAGES'],
    details:
      'Custom-animated infographics, election data visualizations, kinetic Bengali and English typography, and sleek broadcast stings crafted in Adobe After Effects.',
  },
  {
    id: 'political-campaigns',
    title: 'POLITICAL CAMPAIGNS',
    iconType: 'hand',
    description:
      'High-impact campaign films and rapid-response messaging with deep political communication insight.',
    tags: ['TMC WEST BENGAL', 'I-PAC ASSOCIATE', 'VOTER FILMS'],
    details:
      'Hands-on campaign experience with I-PAC (1 Year Associate) and the TMC – Mamata Banerjee campaign in West Bengal, translating grassroots stories into compelling digital narratives.',
  },
  {
    id: 'news-digital',
    title: 'NEWS & DIGITAL',
    iconType: 'phone',
    description:
      'Fast-turnaround editorial newsroom cuts, explainers, and vertical reels engineered for reach.',
    tags: ['NEWS MEDIA', 'DOCUMENTARY', 'SOCIAL REELS'],
    details:
      'Sharp journalistic instincts paired with rapid turnaround workflows for breaking news packages, studio interviews, YouTube explainers, and high-engagement vertical formats.',
  },
  {
    id: 'ai-artist',
    title: 'AI ARTIST',
    iconType: 'brain',
    description:
      'Generative AI visuals, concept frames, and hybrid post-production workflows that push boundaries.',
    tags: ['AI VISUALS', 'CONCEPT ART', 'HYBRID WORKFLOWS'],
    details:
      'Leveraging cutting-edge generative AI tools alongside traditional compositing to build surreal storyboards, stylized campaign visuals, and bespoke B-roll sequences.',
  },
  {
    id: 'design-photo',
    title: 'DESIGN & PHOTO',
    iconType: 'glasses',
    description:
      'Thumbnails, campaign posters, key visuals, and composite artwork crafted in Photoshop.',
    tags: ['ADOBE PHOTOSHOP', 'KEY VISUALS', 'COMPOSITING'],
    details:
      'High-CTR YouTube thumbnails, political rally posters, photo retouching, and layered visual assets designed in Adobe Photoshop to unify every campaign across print and screen.',
  },
];

export const CASE_STUDIES = [
  {
    slug: 'tmc-west-bengal',
    client: 'TMC – MAMATA BANERJEE',
    title: 'WEST BENGAL CAMPAIGN',
    categories: ['VIDEO EDITING', 'POLITICAL CAMPAIGN', 'VISUAL STORYTELLING'],
    filterKey: 'Political Campaigns',
    image: '/images/work-tmc.png',
    tint: '#004e89',
    gridClass: 'tile_feature',
    year: '2024',
    role: 'Campaign Video Editor & Visual Storyteller',
    tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
    summary:
      'High-impact political campaign films, rally highlight reels, and grassroots voter stories crafted for the Trinamool Congress (TMC) – Mamata Banerjee campaign across West Bengal.',
    challenge:
      'Delivering emotionally resonant, broadcast-ready campaign stories on tight election schedules while maintaining consistent messaging across diverse constituencies.',
    solution:
      'Built modular Premiere Pro editing templates paired with custom After Effects Bengali/English kinetic typography and rapid color-grading pipelines to turn raw rally and field footage into viral digital films within hours.',
    deliverables: [
      'Flagship Campaign Anthem & Rally Recaps',
      'Constituency-Level Voter Story Documentaries',
      'Rapid-Response Social Media Reels & Shorts',
      'Custom Lower-Thirds & Bilingual Motion Packages',
    ],
  },
  {
    slug: 'ipac-digital-war-room',
    client: 'I-PAC · ASSOCIATE (1 YEAR)',
    title: 'DIGITAL WAR ROOM',
    categories: ['RAPID-RESPONSE REELS', 'CAMPAIGN STRATEGY', 'MOTION GRAPHICS'],
    filterKey: 'Political Campaigns',
    image: '/images/work-ipac.png',
    tint: '#0c3b6e',
    gridClass: 'tile_top_right',
    year: '2023 – 2024',
    role: 'Associate — Video Editing & Motion Graphics',
    tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
    summary:
      'One full year as an Associate at the Indian Political Action Committee (I-PAC), producing high-velocity digital communication assets, data-driven explainers, and real-time campaign edits.',
    challenge:
      'Political news cycles move by the minute. The digital war room needed edits that were both factually sharp and visually unmistakable on crowded social feeds.',
    solution:
      'Collaborated directly with strategy, research, and copy teams to translate policy milestones and live speeches into punchy 60-second cuts, animated data cards, and shareable vertical reels.',
    deliverables: [
      'Daily Rapid-Response Political Video Cuts',
      'Motion Graphic Infographics & Manifesto Explainers',
      'Cross-Platform Aspect Ratio Mastering (16:9, 9:16, 1:1)',
      'Thumbnail & Key Visual Design in Photoshop',
    ],
  },
  {
    slug: 'newsroom-cut',
    client: 'NEWS MEDIA & BROADCAST',
    title: 'NEWSROOM CUT',
    categories: ['DOCUMENTARY EDITING', 'PREMIERE PRO', 'AUDIO MIXING'],
    filterKey: 'News & Digital',
    image: '/images/work-news.png',
    tint: '#103559',
    gridClass: 'tile_mid_right',
    year: '2024',
    role: 'Lead News & Documentary Editor',
    tools: ['Adobe Premiere Pro', 'Adobe Photoshop'],
    summary:
      'Editorial news packages, ground-report documentaries, and investigative explainers built with clean journalistic pacing and broadcast-grade audio.',
    challenge:
      'Condensing hours of field interviews and archival clips into clear, objective, and engaging 3-to-8 minute news features.',
    solution:
      'Applied disciplined storyboarding, tight J/L-cut dialogue editing, and clean lower-third hierarchies so viewers stay locked into the story without visual clutter.',
    deliverables: [
      'Ground-Report Mini-Documentaries',
      'Multi-Cam Studio Interview Edits',
      'Broadcast News Packages & Cold Opens',
    ],
  },
  {
    slug: 'kinetic-motion',
    client: 'AFTER EFFECTS LAB',
    title: 'KINETIC MOTION',
    categories: ['AFTER EFFECTS', 'TITLE PACKAGES', 'VFX'],
    filterKey: 'Motion Graphics',
    image: '/images/work-motion.png',
    tint: '#005b96',
    gridClass: 'tile_tall_left',
    year: '2024',
    role: 'Motion Graphics Designer',
    tools: ['Adobe After Effects', 'Adobe Photoshop'],
    summary:
      'A showcase of bold kinetic typography, 3D camera-tracked callouts, HUD overlays, and high-energy channel branding packages.',
    challenge:
      'Making complex statistics, timelines, and spoken-word commentary feel electric and effortless to follow.',
    solution:
      'Designed bespoke easing curves, expressive typographic rhythms, and clean vector/raster transitions in After Effects.',
    deliverables: [
      'Broadcast Title Sequences & Stings',
      'Animated Data & Election Graphics',
      'Logo Reveals & Social Transition Packs',
    ],
  },
  {
    slug: 'ai-artist-series',
    client: 'AI VISUAL STORYTELLING',
    title: 'AI ARTIST SERIES',
    categories: ['GENERATIVE AI', 'PHOTOSHOP', 'HYBRID VIDEO'],
    filterKey: 'AI Artist',
    image: '/images/work-ai.png',
    tint: '#2d1b69',
    gridClass: 'tile_wide_right',
    year: '2025',
    role: 'AI Artist & Compositor',
    tools: ['Generative AI Tools', 'Adobe Photoshop', 'Adobe After Effects'],
    summary:
      'Surreal visual concepts, AI-assisted storyboards, and hybrid live-action/generative video sequences that unlock big-budget aesthetics on agile timelines.',
    challenge:
      'Keeping AI-generated frames coherent, stylistically unified, and emotionally grounded in human storytelling.',
    solution:
      'Combined custom prompt engineering with Photoshop matte painting and After Effects camera projection and film-grain finishing.',
    deliverables: [
      'AI Concept Art & Pre-Visualization Boards',
      'Stylized Hybrid Motion Sequences',
      'Bespoke Key Art & Poster Composites',
    ],
  },
  {
    slug: 'freelance-reels',
    client: 'FREELANCE · 6 MONTHS',
    title: 'BRAND & CREATOR REELS',
    categories: ['COMMERCIAL EDITS', 'COLOR GRADING', 'SOUND DESIGN'],
    filterKey: 'Video Editing',
    image: '/images/work-freelance.png',
    tint: '#0b4f6c',
    gridClass: 'tile_full',
    year: '2024 – 2025',
    role: 'Freelance Video Editor & Motion Artist',
    tools: ['Adobe Premiere Pro', 'Adobe After Effects', 'Adobe Photoshop'],
    summary:
      'Six months of independent freelance collaborations with digital creators, regional brands, and media houses — delivering scroll-stopping reels, commercials, and YouTube storytelling.',
    challenge:
      'Adapting seamlessly to each client’s distinct voice while maximizing watch-time and hook retention in the first 3 seconds.',
    solution:
      'Crafted bespoke pacing, sound-effect risers, custom Photoshop thumbnails, and crisp color grades tailored to every brand.',
    deliverables: [
      'High-Retention Instagram Reels & YouTube Shorts',
      'Brand Promo & Product Launch Films',
      'End-to-End Post-Production & Thumbnail Design',
    ],
  },
];

export const REVIEWS = [
  {
    name: 'Arjun Sengupta',
    role: 'Campaign Strategist · I-PAC',
    rating: 5,
    quote:
      'Biswajit brings rare calm and razor-sharp storytelling instincts to high-pressure campaign rooms. His cuts always land on beat.',
  },
  {
    name: 'Debolina Chatterjee',
    role: 'Digital Media Producer · Kolkata',
    rating: 5,
    quote:
      'From raw rally footage to polished motion graphics in record time — Biswajit understands political communication better than anyone.',
  },
  {
    name: 'Rohan Mukherjee',
    role: 'Senior News Editor',
    rating: 5,
    quote:
      'Clean timelines, strong narrative sense, and zero hand-holding needed. His Premiere Pro and After Effects workflow is rock solid.',
  },
  {
    name: 'Ananya Roy',
    role: 'Creative Director · Freelance Client',
    rating: 5,
    quote:
      'Biswajit elevated our digital reels with kinetic typography and AI-assisted visuals that doubled our average watch time.',
  },
  {
    name: 'Subhajit Das',
    role: 'Independent Filmmaker',
    rating: 5,
    quote:
      'Detail-oriented, fast, and genuinely passionate about every frame. His History Honours background shows in how well he structures a story.',
  },
];

export const MARQUEE_ITEMS = [
  { label: 'I-PAC', sub: 'ASSOCIATE · 1 YR' },
  { label: 'TMC CAMPAIGN', sub: 'WEST BENGAL' },
  { label: 'PREMIERE PRO', sub: 'VIDEO EDITING' },
  { label: 'AFTER EFFECTS', sub: 'MOTION GRAPHICS' },
  { label: 'PHOTOSHOP', sub: 'DESIGN & COMPOSITING' },
  { label: 'AI ARTIST', sub: 'GENERATIVE VISUALS' },
  { label: 'CALCUTTA UNIV.', sub: 'B.A. HISTORY HONS.' },
];

export const SKILLS = [
  { name: 'Video Editing', level: 5, tool: 'Adobe Premiere Pro' },
  { name: 'Motion Graphics', level: 5, tool: 'Adobe After Effects' },
  { name: 'AI Artist', level: 5, tool: 'Generative AI & Compositing' },
];

export const SOFTWARE_TOOLS = [
  {
    code: 'Pr',
    name: 'Adobe Premiere Pro',
    role: 'Primary NLE, multicam assembly, rhythmic pacing, audio sweetening & color grading',
  },
  {
    code: 'Ae',
    name: 'Adobe After Effects',
    role: 'Kinetic typography, broadcast lower-thirds, VFX compositing & 2.5D motion',
  },
  {
    code: 'Ps',
    name: 'Adobe Photoshop',
    role: 'Campaign key visuals, YouTube thumbnails, matte painting & photo retouching',
  },
];

export const TIMELINE = [
  {
    period: '2018 – 2021',
    title: 'Calcutta University — B.A. History Honours',
    description:
      'Graduated with a Bachelor of Arts in History Honours (GPA: 6.65), developing deep analytical research skills and a strong foundation in narrative storytelling and Indian political history.',
    current: false,
  },
  {
    period: 'Political Campaign',
    title: 'TMC – Mamata Banerjee (West Bengal)',
    description:
      'Contributed hands-on video editing and visual communication for one of India’s most dynamic state-level political campaigns, crafting rally films and digital voter outreach.',
    current: false,
  },
  {
    period: '1 Year',
    title: 'I-PAC — Associate',
    description:
      'Worked as an Associate at the Indian Political Action Committee (I-PAC), delivering rapid-response video edits, motion graphics, and political communication assets at scale.',
    current: false,
  },
  {
    period: '6 Months · Present',
    title: 'Freelance Video Editor, Motion & AI Artist',
    description:
      'Partnering with growth-driven media organizations, creators, and campaigns from Kolkata (Sonarpur) — combining Premiere Pro, After Effects, Photoshop, and AI workflows.',
    current: true,
  },
];

export const FAQS = [
  {
    q: 'What types of video editing projects does Biswajit specialize in?',
    a: 'Biswajit specializes in political campaign films, news media packages, documentary storytelling, kinetic motion graphics, high-retention social reels, and AI-enhanced visual content.',
  },
  {
    q: 'Which software and tools are part of the daily workflow?',
    a: 'Every project is crafted using industry-standard Adobe Creative Cloud tools — Adobe Premiere Pro, Adobe After Effects, and Adobe Photoshop — alongside modern generative AI workflows.',
  },
  {
    q: 'What is Biswajit’s experience in political communication?',
    a: 'He served 1 year as an Associate at I-PAC and worked on the TMC – Mamata Banerjee campaign in West Bengal, giving him first-hand expertise in rapid-response war-room editing and voter-focused storytelling.',
  },
  {
    q: 'Is Biswajit available for full-time roles as well as freelance projects?',
    a: 'Yes! Biswajit is actively seeking opportunities to contribute his creative expertise, technical skills, and campaign experience to a growth-driven media or political organization, while also taking select freelance commissions.',
  },
  {
    q: 'Where is Biswajit based and can he work remotely?',
    a: 'He is based in Sonarpur, Kolkata (Kol-700150, West Bengal) and is available for both on-site roles in Kolkata / across India and remote post-production collaborations worldwide.',
  },
  {
    q: 'How quickly can urgent campaign or newsroom edits be turned around?',
    a: 'Having worked in fast-paced political war rooms and news media environments, Biswajit is built for rapid turnarounds — delivering clean, broadcast-ready reels and cuts on tight deadlines.',
  },
];
