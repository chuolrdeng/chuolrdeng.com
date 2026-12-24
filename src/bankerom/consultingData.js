/** Marketing home content for Bankerom as a forward-deployed technology company. */
import { publicMoneyCell, publicPrice } from '../moneyDisplay'

export const bankeromCredibilityStrip = [
  { label: 'Jow Calendar', value: '200+ users' },
  { label: 'Jow Nath', value: '500 signups in week one' },
  { label: 'Claro', value: 'SCET Pitch Winner' },
  { label: 'Claro', value: '50+ senior interviews' },
]

export const bankeromHeroScreens = [
  {
    src: '/bankerom/projects/jow-calendar.jpg',
    label: 'Jow Calendar',
    caption: 'Voice-first scheduling assistant',
  },
  {
    src: '/bankerom/projects/source-church.jpg',
    label: 'Source Church',
    caption: 'Website connected to daily operations',
  },
  {
    src: '/bankerom/projects/jow-nath.jpg',
    label: 'Jow Nath',
    caption: 'Music streaming web app',
  },
  {
    src: '/bankerom/projects/kumes-kitchen.jpg',
    label: "Kume's Kitchen",
    caption: 'Booking site for a small food business',
  },
]

export const bankeromOffers = {
  fit: {
    n: 'Discovery sprint',
    t: '1 to 2 weeks',
    p: publicPrice('From $2,500'),
    d: 'A clear picture of where software and AI help, and where they do not.',
    l: ['Workflow and data review', 'Ranked use cases', 'Risk and privacy notes', 'Written success criteria'],
    interest: 'AI Consultant',
  },
  bot: {
    n: 'Assistant with sources',
    t: '4 to 6 weeks',
    p: publicPrice('From $12,000'),
    d: 'A chat and voice assistant that answers from your approved documents.',
    l: ['Sources shown with every answer', 'Web and mobile interface', 'Privacy and accuracy checks', 'Staff training'],
    interest: 'AI Engineer',
  },
  auto: {
    n: 'Agent workflows',
    t: '4 to 8 weeks',
    p: publicPrice('From $15,000'),
    d: 'Agents that take over repetitive steps while people approve the important ones.',
    l: ['Process mapping', 'Agent build and testing', 'Human approval steps', 'Usage dashboard'],
    interest: 'AI Engineer',
  },
  data: {
    n: 'Data foundation',
    t: '3 to 6 weeks',
    p: publicPrice('From $8,000'),
    d: 'Clean, connected data and dashboards your leaders will use.',
    l: ['Pipelines and database design', 'Quality checks', 'Dashboards', 'Documentation'],
    interest: 'Data Engineer',
  },
  retain: {
    n: 'Run and improve',
    t: 'Monthly',
    p: publicPrice('From $1,500'),
    d: 'Hosting, monitoring, accuracy checks, and monthly improvements after launch.',
    l: [
      'Hosting and uptime monitoring',
      'Accuracy checks and regression tests',
      'Monthly improvement backlog',
      'Optional support hours (plan-dependent)',
    ],
    interest: 'AI Consultant',
  },
  app: {
    n: 'Web and mobile apps',
    t: '8 to 10 weeks',
    p: publicPrice('From $20,000'),
    d: 'A web or mobile product with the backend, database, and launch support.',
    l: ['Design and prototype', 'Web, Android, and iOS builds', 'Backend and database', 'Launch support'],
    interest: 'Web development',
  },
  team: {
    n: 'Team workshop or cohort',
    t: '1 day to 6 weeks',
    p: publicPrice('From $1,800'),
    d: 'Hands-on AI training built around your own tasks.',
    l: ['Tailored sessions', 'Practice with your material', 'Prompt and agent playbook', 'Follow-up office hours'],
    interest: 'Workshop or training',
  },
  talk: {
    n: 'Speaking and keynotes',
    t: 'Half day to 1 day',
    p: publicPrice('From $1,500'),
    d: 'Talks on gen AI and agentic AI for conferences, schools and community events.',
    l: ['Tailored talk and slides', 'Live Q&A', 'Optional student session, ages 12 to 18', 'Follow-up resources'],
    interest: 'Speaking',
  },
  lang: {
    n: 'Language AI project',
    t: '6 to 12 weeks',
    p: 'Scoped per project',
    d: 'Corpora, translation, search, or speech tools for a language your users need.',
    l: ['Corpus building and cleaning', 'Model and retrieval setup', 'Community review', 'Evaluation report'],
    interest: 'AI Consultant',
  },
}

export const bankeromChipLabels = {
  fit: 'Figure out where to start',
  bot: 'Launch an assistant',
  auto: 'Automate a workflow',
  data: 'Fix our data',
  app: 'Build an app or site',
  team: 'Train my team',
  talk: 'Book a speaker',
}

/** Home ladder kept for package lookup, contact mapping, and scorecard suggestions. */
export const bankeromLadderRungs = [
  {
    key: 'fit',
    tag: 'Start here',
    tagClass: '',
    n: 'Discovery sprint',
    t: '1 to 2 weeks',
    p: publicPrice('From $2,500'),
    d: 'Where software and AI fit in your work, what your data can support, the risks, and a ranked plan you can act on.',
  },
  {
    key: 'bot',
    tag: 'AI systems',
    tagClass: 'b',
    n: 'Assistant with sources',
    t: '4 to 6 weeks',
    p: publicPrice('From $12,000'),
    d: 'A chat and voice assistant that answers from your approved documents, with sources shown and guardrails on.',
  },
  {
    key: 'auto',
    tag: 'AI systems',
    tagClass: 'b',
    n: 'Agent workflows',
    t: '4 to 8 weeks',
    p: publicPrice('From $15,000'),
    d: 'AI agents that handle intake, triage, reporting, and follow-ups, with a person approving the steps that matter.',
  },
  {
    key: 'data',
    tag: 'Tools',
    tagClass: 'b',
    n: 'Data foundation',
    t: '3 to 6 weeks',
    p: publicPrice('From $8,000'),
    d: 'Clean pipelines, a database that makes sense, and dashboards leaders actually open.',
  },
  {
    key: 'app',
    tag: 'Tools',
    tagClass: 'b',
    n: 'Web and mobile apps',
    t: '8 to 10 weeks',
    p: publicPrice('From $20,000'),
    d: 'A web or mobile product with backend, database, and launch support.',
  },
  {
    key: 'retain',
    tag: 'Ongoing',
    tagClass: 'r',
    n: 'Run and improve',
    t: 'Monthly',
    p: publicPrice('From $1,500'),
    pSub: 'per month',
    d: 'Hosting, monitoring, accuracy checks, and monthly improvements after launch.',
  },
  {
    key: 'talk',
    tag: 'Enable',
    tagClass: 'r',
    n: 'Speaking and keynotes',
    t: 'Half day to 1 day',
    p: publicPrice('From $1,500'),
    d: 'Talks on gen AI and agentic AI for conferences, schools, and community events, including a 45-minute interactive session for ages 12 to 18.',
  },
]

export const bankeromPillars = [
  {
    id: 'tools',
    eyebrow: 'Technological tools',
    title: 'Software your team can run every day.',
    desc: 'Apps, internal tools, dashboards, and the data underneath them.',
    image: '/bankerom/projects/source-church.jpg',
    imageAlt: 'Source Church website, a Bankerom operations build',
    items: [
      { key: 'app', title: 'Web and mobile apps', desc: 'From first prototype to launch.' },
      { key: 'data', title: 'Internal tools and dashboards', desc: 'Screens and data operators open every day.' },
      { key: 'auto', title: 'Integrations and automations', desc: 'Connect the tools you already use.' },
    ],
  },
  {
    id: 'ai',
    eyebrow: 'Intelligent AI systems',
    title: 'AI that does real work, with people in control.',
    desc: 'Assistants, agent workflows, and AI inside products. People approve what matters.',
    image: '/bankerom/projects/jow-calendar.jpg',
    imageAlt: 'Jow Calendar, a voice-first AI scheduling assistant',
    items: [
      { key: 'bot', title: 'Assistants with sources', desc: 'Answers from approved documents, with the source shown.' },
      { key: 'auto', title: 'Agent workflows', desc: 'Agents handle the repeat steps. A person signs off.' },
      { key: 'fit', title: 'AI features in products', desc: 'Search, planning, and help inside software people already use.' },
    ],
  },
]

export const bankeromOngoing = {
  key: 'retain',
  eyebrow: 'Ongoing',
  title: 'Run and improve',
  desc: 'After launch we monitor, check accuracy, and keep shipping improvements.',
}

/** Rows for package details. Order matches the two service lines, then ongoing and enablement. */
export const bankeromPricingPackageKeys = [
  'fit',
  'app',
  'data',
  'bot',
  'auto',
  'retain',
  'team',
  'talk',
  'lang',
]

export const bankeromAudiences = [
  'Startups',
  'Businesses',
  'Operations teams',
  'Schools',
  'Nonprofits',
]

export const bankeromLearnTiles = [
  {
    title: 'Workshops',
    desc: 'Half-day sessions on gen AI and agentic AI.',
  },
  { title: 'Cohorts', desc: 'Multi-week programs built around your own tasks.' },
  { title: 'Curriculum licensing', desc: 'AI and data courses with instructor guides.' },
  { title: 'Speaking', desc: "Talks for conferences, schools, and communities, including Who's Teaching the Machine?" },
]

export const bankeromWorkCards = [
  {
    id: 'church',
    title: 'Source Church',
    line: 'Technological tools',
    desc: 'A live church site for giving, events, visitors, and check-in.',
    image: '/bankerom/projects/source-church.jpg',
    imageAlt: 'Source Church homepage',
  },
  {
    id: 'jowcal',
    title: 'Jow Calendar',
    line: 'Intelligent AI systems',
    desc: 'Voice scheduling for 200+ students.',
    image: '/bankerom/projects/jow-calendar.jpg',
    imageAlt: 'Jow Calendar product screen',
  },
  {
    id: 'jow',
    title: 'Jow Nath',
    line: 'Technological tools',
    desc: '500 signups in week one. Live music streaming.',
    image: '/bankerom/projects/jow-nath.jpg',
    imageAlt: 'Jow Nath home screen',
  },
  {
    id: 'kume',
    title: "Kume's Kitchen",
    line: 'Technological tools',
    desc: 'A live booking site for a private chef.',
    image: '/bankerom/projects/kumes-kitchen.jpg',
    imageAlt: "Kume's Kitchen homepage",
  },
  {
    id: 'claro',
    title: 'Claro',
    line: 'Intelligent AI systems',
    desc: 'SCET Pitch Winner. Benefits matching for seniors.',
    image: '/bankerom/claro/democracy-tech-screen.jpg',
    imageAlt: 'Claro presentation screen at Democracy Tech 2026',
  },
  {
    id: 'naath',
    title: 'Naath AI',
    line: 'Intelligent AI systems',
    desc: '40,000+ parallel pairs in a live retrieval assistant.',
    image: '/bankerom/projects/naath-ai.jpg',
    imageAlt: 'Naath AI homepage',
  },
]

export const bankeromCases = {
  church: {
    t: 'Source Church',
    s: 'A website and operations setup for a new church in Omaha.',
    p: 'A new church needed giving, events, visitors, and kids check-in ready before opening.',
    b: 'A Next.js site connected to Planning Center for visits, giving, events, and check-in.',
    r: 'Live at sourcechurchne.org. The team runs daily operations in Planning Center.',
    k: 'Next.js, Planning Center API, forms, embeds',
    m: ['Visits, giving, events, check-in', '40+ children expected at opening'],
    offerKey: 'auto',
    image: '/bankerom/projects/source-church.jpg',
    href: 'https://www.sourcechurchne.org/',
  },
  jowcal: {
    t: 'Jow Calendar',
    s: 'A voice-first AI scheduling assistant.',
    p: 'People needed a faster way to book meetings than clicking through menus.',
    b: 'A voice and text assistant for scheduling, availability, and daily briefings.',
    r: 'Live at jowcalendar.com. Used by 200+ UC Berkeley students.',
    k: 'Next.js, voice, calendar intelligence',
    m: ['200+ active users', 'Voice and text scheduling'],
    offerKey: 'bot',
    image: '/bankerom/projects/jow-calendar.jpg',
    href: 'https://jowcalendar.com',
  },
  jow: {
    t: 'Jow Nath',
    s: 'A streaming home for music, live on the web.',
    p: 'Artists and listeners needed a streaming platform with listener, artist, and admin tools.',
    b: 'A music streaming web app at jownath.com, plus an Expo mobile app. Android launches first.',
    r: '500 signups in the first week and 250 active listeners. Store launch is in progress.',
    k: 'Next.js, Supabase, Cloudflare R2, Expo (React Native)',
    m: ['Web app live', 'Android first'],
    offerKey: 'app',
    image: '/bankerom/projects/jow-nath.jpg',
    href: 'https://jownath.com',
  },
  kume: {
    t: "Kume's Kitchen",
    s: 'A booking site for a private chef and cooking classes.',
    p: 'A small food business needed menus, classes, and a way for clients to get in touch.',
    b: 'A public site for dishes, catering, classes, and contact.',
    r: 'Live at kumekitchen.vercel.app.',
    k: 'Web design, menus, contact flows',
    m: ['Menus, catering, classes', 'Live booking site'],
    offerKey: 'app',
    image: '/bankerom/projects/kumes-kitchen.jpg',
    href: 'https://kumekitchen.vercel.app',
  },
  claro: {
    t: 'Claro',
    s: 'A mobile-first platform helping seniors discover and apply for government benefits.',
    p: 'Seniors needed a clearer way to find and apply for benefits.',
    b: 'A mobile-first platform built with Next.js, Supabase, Prisma, and LLM integration, informed by 50+ senior interviews.',
    r: 'SCET Pitch Winner. Democracy Tech Champion 2026, then the Collider Cup.',
    k: 'Next.js, Supabase, Prisma, LLM integration',
    m: ['SCET Pitch Winner', '50+ senior interviews'],
    offerKey: 'app',
    image: '/bankerom/claro/democracy-tech-screen.jpg',
    href: 'https://clarobenefits.com',
  },
  naath: {
    t: 'Naath AI',
    s: 'A retrieval-based assistant and shared text corpus.',
    p: 'The work needed a corpus and a retrieval app of its own.',
    b: 'A retrieval app on Next.js and Supabase, with a shared corpus from Bible, storybook, dictionary, and learner texts.',
    r: 'Live at naathai.vercel.app, with 40,000+ parallel pairs.',
    k: 'Retrieval-augmented generation, corpus building, NLP, Python, Next.js, Supabase',
    m: ['40,000+ parallel pairs', 'Corpus-verified answers'],
    offerKey: 'lang',
    image: '/bankerom/projects/naath-ai.jpg',
    href: 'https://naathai.vercel.app',
  },
  ntu: {
    t: 'AI and Indigenous Innovations',
    s: 'A university course on AI, grounded in Indigenous innovation.',
    p: 'Navajo Technical University needed an AI course built around Indigenous innovation.',
    b: 'A 16-week course with UC Berkeley and NTU faculty, built around the Diné Philosophy of Education.',
    r: 'Week 16 ends with student capstones before tribal leaders.',
    k: 'Curriculum design, AI literacy, open-access readings, capstone projects',
    m: ['16 weeks', 'Capstones before tribal leaders'],
    offerKey: 'team',
  },
}

export const bankeromProcessSteps = [
  { title: 'Embed', desc: 'We learn your workflow from inside your team.' },
  { title: 'Define success', desc: 'We write the outcome and what done means.' },
  { title: 'Build in production', desc: 'We ship a working use case to real users.' },
  { title: 'Scale and hand over', desc: 'We document the work and leave your team able to run it.' },
]

export const bankeromTrustPrinciples = [
  { title: 'Your data stays in your accounts', desc: 'We build in your tools and delete our copies at handover.' },
  { title: 'Answers come with sources', desc: 'Assistants answer from approved documents and show the source.' },
  { title: 'People approve what matters', desc: 'Agents draft. A person signs off on sensitive steps.' },
  { title: 'You own the work', desc: 'Code, prompts, and documentation are yours at handover.' },
]

export const bankeromFaqs = [
  { q: 'Who do you work with?', a: 'If the work needs software or AI that people will use, we can scope it.' },
  { q: 'How long does a project take?', a: 'Discovery takes one to two weeks. Most builds take four to ten weeks after that.' },
  { q: 'Do you train models on our data?', a: 'No. We do not use client data to train public models.' },
  { q: 'What happens after launch?', a: 'Run it with our documentation, or add monthly monitoring and improvements.' },
  { q: 'Can you work with a small budget?', a: 'Yes. Start with discovery or a workshop, then build in stages.' },
  { q: 'Do you work in languages other than English?', a: 'Yes. We can build for the languages a project needs.' },
]

export const bankeromMetaDescription =
  'Bankerom builds software and AI with your team, shipped to production.'

/** AI readiness scorecard — matches HTML prototype QZ / AREAS */
export const bankeromQuizQuestions = [
  [
    'Do you know which tasks AI should help with?',
    'We have not looked yet',
    'A few ideas',
    'A ranked list',
    'Already in a pilot',
  ],
  [
    'How is your data stored?',
    'Paper and scattered files',
    'Spreadsheets and email',
    'A shared database',
    'Clean, documented pipelines',
  ],
  [
    'Who would own an AI project?',
    'Nobody yet',
    'One busy person',
    'A named lead',
    'A small team',
  ],
  [
    'How do you handle privacy and consent?',
    'No clear rules',
    'Informal habits',
    'A written policy',
    'Policy plus regular reviews',
  ],
  [
    'Does your team use AI tools today?',
    'Not at all',
    'A few people, on their own',
    'Many people, no guidance',
    'Everyone, with shared guidelines',
  ],
  [
    'How soon do you want to start?',
    'No timeline yet',
    'In 3 to 6 months',
    'In 1 to 3 months',
    'Ready to start now',
  ],
]

export const bankeromQuizAreas = ['Strategy', 'Data', 'Ownership', 'Privacy', 'Skills', 'Timeline']

/** Stored for later public pricing. Not shown on Bankerom pages. */
export const bankeromQuizBudgetQuestion = [
  'What budget is ready?',
  'None yet',
  'Under $5,000',
  '$5,000 to $20,000',
  'Over $20,000',
]

export const bankeromBookingSlots = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']

const bankeromRetainerPlansStored = [
  ['Essentials', '$1,500', 'Monitoring and accuracy checks, 4 support hours, monthly report'],
  ['Growth', '$3,000', 'Everything in Essentials, plus monthly improvements, 10 support hours, quarterly review'],
  ['Partner', '$5,500', 'Everything in Growth, plus a fractional AI lead, 20 support hours, priority response'],
]

/** Price strings stay in bankeromRetainerPlansStored. Public rows never include dollar amounts. */
export const bankeromRetainerPlans = bankeromRetainerPlansStored.map(([name, price, inc]) => [
  name,
  publicMoneyCell(price),
  inc,
])
