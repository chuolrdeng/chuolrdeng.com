/** Marketing home content aligned with the Bankerom HTML prototype. */
import { HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW } from '../siteFlags'
import { publicMoneyCell, publicPrice } from '../moneyDisplay'

export const bankeromCredibilityStrip = [
  { label: 'Founder', value: 'Thok Nath Research Institute' },
  { label: 'Partnerships', value: 'Google Translate, BBC World News' },
  { label: 'Training', value: 'UC Berkeley, Development Engineering' },
  { label: 'Fellowships', value: 'NSF Fellow, Mastercard Foundation Scholar' },
]

export const bankeromOffers = {
  fit: {
    n: 'AI readiness audit',
    t: '1 to 2 weeks',
    p: publicPrice('From $2,500'),
    d: 'A clear picture of where AI helps you and where it does not.',
    l: ['Data and workflow review', 'Ranked use cases', 'Risk and privacy notes', '90-day roadmap'],
    interest: 'AI Consultant',
  },
  bot: {
    n: 'Assistant in a box',
    t: '4 to 6 weeks',
    p: publicPrice('From $12,000'),
    d: 'A chat and voice assistant that answers from your approved documents.',
    l: ['Sources shown with every answer', 'Web and mobile interface', 'Privacy and accuracy checks', 'Staff training'],
    interest: 'AI Engineer',
  },
  auto: {
    n: 'Agentic workflows',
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
    n: 'Android and iOS apps',
    t: '8 to 10 weeks',
    p: publicPrice('From $20,000'),
    d: 'A mobile MVP with an AI feature, ready for the app stores.',
    l: ['Design and prototype', 'Android and iOS builds', 'Backend and database', 'Store launch support'],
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
    d: 'Corpora, translation, search, or speech tools for languages big vendors skip.',
    l: ['Corpus building and cleaning', 'Model and retrieval setup', 'Community review', 'Evaluation report'],
    interest: 'AI Consultant',
  },
}

export const bankeromChipLabels = {
  fit: 'Figure out where AI fits',
  bot: 'Launch an assistant',
  auto: 'Automate busywork',
  data: 'Fix our data',
  app: 'Build a mobile app',
  team: 'Train my team',
  lang: 'Work in a local language',
  talk: 'Book a speaker',
}

/** Home ladder — copy matches HTML prototype (can differ from short offer summaries). */
export const bankeromLadderRungs = [
  {
    key: 'fit',
    tag: 'Start here',
    tagClass: '',
    n: 'AI readiness audit',
    t: '1 to 2 weeks',
    p: publicPrice('From $2,500'),
    d: 'Where AI fits in your work, what your data can support, the risks, and a ranked roadmap you can act on.',
  },
  {
    key: 'bot',
    tag: 'Build',
    tagClass: 'b',
    n: 'Assistant in a box',
    t: '4 to 6 weeks',
    p: publicPrice('From $12,000'),
    d: 'A chat and voice assistant that answers from your approved documents, with sources shown and guardrails on.',
  },
  {
    key: 'auto',
    tag: 'Build',
    tagClass: 'b',
    n: 'Agentic workflows',
    t: '4 to 8 weeks',
    p: publicPrice('From $15,000'),
    d: 'AI agents that handle intake, triage, reporting, and follow-ups, with a person approving the steps that matter.',
  },
  {
    key: 'data',
    tag: 'Build',
    tagClass: 'b',
    n: 'Data foundation',
    t: '3 to 6 weeks',
    p: publicPrice('From $8,000'),
    d: 'Clean pipelines, a database that makes sense, and dashboards leaders actually open.',
  },
  {
    key: 'app',
    tag: 'Build',
    tagClass: 'b',
    n: 'Android and iOS apps',
    t: '8 to 10 weeks',
    p: publicPrice('From $20,000'),
    d: 'A mobile MVP with an AI feature built in, ready for the app stores.',
  },
  {
    key: 'retain',
    tag: 'Retain',
    tagClass: 'r',
    n: 'Run and improve',
    t: 'Monthly',
    p: publicPrice('From $1,500'),
    pSub: 'per month',
    d: 'Hosting, monitoring, accuracy checks, and monthly improvements after launch.',
  },
  {
    key: 'talk',
    tag: 'Teach',
    tagClass: 'r',
    n: 'Speaking and keynotes',
    t: 'Half day to 1 day',
    p: publicPrice('From $1,500'),
    d: 'Talks on gen AI and agentic AI for conferences, schools, and community events, including a 45-minute interactive session for ages 12 to 18.',
  },
]

/** Rows for pricing modal: booked packages (excludes lang — scoped separately). Order matches ladder where applicable. */
export const bankeromPricingPackageKeys = [
  'fit',
  'bot',
  'auto',
  'data',
  'app',
  'retain',
  'talk',
  'lang',
]

export const bankeromAudiences = [
  { title: 'Education and scholarships', desc: 'Applicant guides, mentor matching, and student support assistants.' },
  { title: 'Civic access', desc: 'Benefits eligibility, multilingual help, and transit-aware service design.' },
  { title: 'Language and culture', desc: 'Tools for low-resource languages: corpora, translation, speech, and search.' },
  { title: 'Development and nonprofits', desc: 'Survey analysis, donor reporting, and secure financial tracking.' },
  { title: 'Early-stage ventures', desc: 'From idea to a working product with real users.' },
]

export const bankeromLearnTiles = [
  {
    title: 'Workshops',
    desc: HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
      ? 'Half-day sessions on gen AI and agentic AI: what is real, what is hype, and what to do on Monday.'
      : 'Half-day sessions on gen AI and agentic AI: what is real, what is hype, and what to do on Monday. From $1,800.',
  },
  { title: 'Cohorts', desc: 'Multi-week programs that take staff from first prompt to a working automation. Built around your own tasks.' },
  { title: 'Curriculum licensing', desc: 'Ready-made AI and data courses for universities and training programs, with instructor guides.' },
  { title: 'Speaking', desc: "Keynotes and talks for conferences, schools, and communities, including Who's Teaching the Machine?, a 45-minute interactive talk for ages 12 to 18." },
]

export const bankeromWorkCards = [
  { id: 'naath', title: 'Naath AI', desc: 'A retrieval-based app and shared text corpus for the Nuer language, built with partners including Google Translate and BBC World News.' },
  { id: 'ntu', title: 'AI and Indigenous Innovations', desc: 'A 16-week curriculum developed for Navajo Technical University.' },
  { id: 'jow', title: 'Jow Nath', desc: 'A live music streaming platform for Nuer artists, heading to mobile stores.' },
  { id: 'church', title: 'Source Church', desc: 'A custom website connected to Planning Center for giving, events, visitors, and kids check-in.' },
]

export const bankeromCases = {
  naath: {
    t: 'Naath AI',
    s: 'A retrieval-based app and shared text corpus for the Nuer language.',
    p: 'Nuer has very little digital text, and mainstream translation and AI tools barely support it.',
    b: 'A retrieval-based language app on Next.js and Supabase, with a shared corpus drawn from Bible, storybook, dictionary and learner-text sources. Built through the Thok Nath Research Institute, which has partnerships with Google Translate and BBC World News.',
    r: 'Live at naathai.vercel.app, with a corpus of 40,000+ parallel Nuer and English pairs that other tools can build on.',
    k: 'Retrieval-augmented generation, corpus building, NLP, Python, Next.js, Supabase',
    m: ['40,000+ parallel pairs', 'Corpus-verified answers'],
    offerKey: 'lang',
  },
  ntu: {
    t: 'AI and Indigenous Innovations',
    s: 'A university course on AI, grounded in Indigenous innovation.',
    p: 'Navajo Technical University needed an AI course built around Indigenous innovation, not a generic syllabus.',
    b: 'A complete 16-week course developed in partnership with UC Berkeley and the NTU faculty team, built around the Diné Philosophy of Education, with open-access readings and a single assignment track.',
    r: 'The course ends in Week 16 with student capstone presentations before tribal leaders. It is the model for Bankerom curriculum licensing.',
    k: 'Curriculum design, AI literacy, open-access readings, capstone projects',
    m: ['16 weeks', 'Capstones before tribal leaders'],
    offerKey: 'team',
  },
  jow: {
    t: 'Jow Nath',
    s: 'A streaming home for Nuer music.',
    p: 'Nuer artists and listeners needed a streaming platform built for them.',
    b: 'A music streaming web app for listeners, artists and admins, live at jownath.com, plus a mobile app built with Expo. Android launches first.',
    r: 'Live on the web, with the mobile store launch in progress.',
    k: 'Next.js, Supabase, Cloudflare R2, Expo (React Native)',
    m: ['Web app live', 'Android first'],
    offerKey: 'app',
  },
  church: {
    t: 'Source Church',
    s: 'A website and operations setup for a new church in Omaha.',
    p: 'A new church needed service times, giving, events, visitor follow-up, and kids check-in for 40+ children ready before its grand opening.',
    b: 'A custom Next.js website connected to Planning Center. The visit form creates People records, giving and events embed on the site, and lobby iPads run Planning Center check-in.',
    r: 'Built for sourcechurchne.org, so the team can run visitors, events and giving from Planning Center tools it controls.',
    k: 'Next.js, Planning Center API, forms, embeds',
    m: ['Visits, giving, events, check-in', '40+ children expected at opening'],
    offerKey: 'auto',
  },
}

export const bankeromProcessSteps = [
  { title: 'Audit', desc: 'We map your goals, data, and risks.' },
  { title: 'Prototype', desc: 'A working demo in two weeks, tested on your real material.' },
  { title: 'Launch', desc: 'Production build with privacy and accuracy checks.' },
  { title: 'Handover', desc: 'Training, documentation, and optional monthly support.' },
]

export const bankeromTrustPrinciples = [
  { title: 'Your data stays in your accounts', desc: 'We build inside your cloud and tools where possible, and delete our copies at handover.' },
  { title: 'Answers come with sources', desc: 'Assistants answer only from approved documents and show where each answer came from.' },
  { title: 'People approve what matters', desc: 'Agents draft and suggest. A person signs off on sensitive steps.' },
  { title: 'You own the work', desc: 'Code, prompts, and documentation are yours at handover.' },
]

export const bankeromFaqs = [
  { q: 'How long does a project take?', a: 'An audit takes one to two weeks. Most builds take four to ten weeks after that.' },
  { q: 'Do you train models on our data?', a: 'No. We do not use client data to train public models.' },
  { q: 'What happens after launch?', a: 'You can run it yourself with our documentation, or add a monthly plan for monitoring and improvements.' },
  { q: 'Can you work with a small budget?', a: 'Yes. Start with the audit or a workshop, then build in stages as funding allows.' },
  { q: 'Do you work in languages other than English?', a: 'Yes. Language AI for under-served languages is a core part of our work.' },
]

export const bankeromMetaDescription =
  'Bankerom plans, builds, and teaches AI for nonprofits, universities, and civic and education ventures.'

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
  HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
    ? [
        'How soon do you want to start?',
        'No timeline yet',
        'In 3 to 6 months',
        'In 1 to 3 months',
        'Ready to start now',
      ]
    : [
        'What budget is ready?',
        'None yet',
        'Under $5,000',
        '$5,000 to $20,000',
        'Over $20,000',
      ],
]

export const bankeromQuizAreas = HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
  ? ['Strategy', 'Data', 'Ownership', 'Privacy', 'Skills', 'Timeline']
  : ['Strategy', 'Data', 'Ownership', 'Privacy', 'Skills', 'Budget']

export const bankeromBookingSlots = ['9:00 AM', '10:30 AM', '1:00 PM', '2:30 PM', '4:00 PM']

const bankeromRetainerPlansDollars = [
  ['Essentials', '$1,500', 'Monitoring and accuracy checks, 4 support hours, monthly report'],
  ['Growth', '$3,000', 'Everything in Essentials, plus monthly improvements, 10 support hours, quarterly review'],
  ['Partner', '$5,500', 'Everything in Growth, plus a fractional AI lead, 20 support hours, priority response'],
]

export const bankeromRetainerPlans = HIDE_BANKEROM_PRICING_FOR_SCHOOL_REVIEW
  ? bankeromRetainerPlansDollars.map(([name, price, inc]) => [name, publicMoneyCell(price), inc])
  : bankeromRetainerPlansDollars
