const logoMap = {
  // Core Models
  'ChatGPT': '/logos/chatgpt.svg',
  'Claude': '/logos/claude.svg',
  'Gemini': '/logos/gemini.svg',
  'Grok': '/logos/grok.svg',
  
  // Building
  'Cursor': '/logos/cursor.svg',
  'Claude Code': '/logos/claude.svg',
  'Codex': '/logos/codex.svg',
  'Lovable': '/logos/lovable.svg',
  
  // Research & Learning
  'NotebookLM': '/logos/notebooklm.svg',
  'Perplexity': '/logos/perplexity.svg',
  
  // Meetings
  'Granola': '/logos/granola.svg',
  
  // Automation
  'Manus': '/logos/manus.svg',
  'Zapier': '/logos/zapier.svg',
  'n8n': '/logos/n8n.svg',
  'Base44': '/logos/base44.svg',
  
  // Design
  'Canva': '/logos/canva.svg',
  
  // Editing
  'CapCut': '/logos/capcut.svg',
  
  // Organisation
  'Notion': '/logos/notion.svg',
  
  // Speed
  'Wispr Flow': '/logos/wispr-flow.svg',
  
  // Video without filming
  'HeyGen': '/logos/heygen.svg',
  'Synthesia': '/logos/synthesia.svg',
  'Midjourney': '/logos/midjourney.svg',
  'Runway': '/logos/runway.svg',
  
  // Content
  'Poppy AI': '/logos/poppy-ai.svg',
  'Opus Clip': '/logos/opus-clip.svg',
  
  // Messaging
  'ManyChat': '/logos/manychat.svg',
  
  // Voice
  'Fish Audio': '/logos/fish-audio.svg',
  
  // Music
  'Suno': '/logos/suno.svg',
  'MusicFX': '/logos/musicfx.svg',
  
  // Presentations
  'Gamma': '/logos/gamma.svg',
  
  // Newsletter
  'Kit': '/logos/kit.svg',
  
  // Business ops
  'Mercury': '/logos/mercury.svg',
  
  // Job hunting
  'Teal': '/logos/teal.svg',
  
  // Interviews
  'Big Interview': '/logos/big-interview.svg',
  
  // Study
  'Originality AI': '/logos/originality-ai.svg',
  
  // Images & Video
  'ImageFX': '/logos/imagefx.svg',
  'VideoFX': '/logos/videofx.svg',
}

export const bankeromTools = [
  {
    name: 'ChatGPT',
    category: 'Core model',
    tag: 'In my stack',
    description: 'My default for fast answers, drafting, and thinking out loud when I don\'t need a second opinion.',
    url: 'https://chatgpt.com',
    logo: logoMap['ChatGPT'],
  },
  {
    name: 'Claude',
    category: 'Core model',
    tag: 'In my stack',
    description: 'What I reach for on anything that needs care, nuance, or longer reasoning, including most of my writing.',
    url: 'https://claude.ai',
    logo: logoMap['Claude'],
  },
  {
    name: 'Gemini',
    category: 'Core model',
    tag: 'In my stack',
    description: 'My third model in rotation, useful for cross-checking answers and for anything tied into Google\'s ecosystem.',
    url: 'https://gemini.google.com',
    logo: logoMap['Gemini'],
  },
  {
    name: 'Grok',
    category: 'Core model',
    tag: 'In my stack',
    description: 'My go to when I want a read on what\'s happening right now, especially anything tied to what\'s live on X.',
    url: 'https://grok.com',
    logo: logoMap['Grok'],
  },
  {
    name: 'Cursor',
    category: 'Building',
    tag: 'In my stack',
    description: 'How I actually build and ship code now. It\'s changed how fast I can take a project idea to something working.',
    url: 'https://cursor.com',
    logo: logoMap['Cursor'],
  },
  {
    name: 'Claude Code',
    category: 'Building',
    tag: 'In my stack',
    description: 'What I use when I want an AI actually working inside my codebase, not just answering questions about it.',
    url: 'https://claude.com/claude-code',
    logo: logoMap['Claude'],
  },
  {
    name: 'Codex',
    category: 'Building',
    tag: 'In my stack',
    description: 'Another coding assistant in my rotation, handy for quick scripts and for comparing an approach against Cursor.',
    url: 'https://openai.com/codex',
    logo: logoMap['ChatGPT'],
  },
  {
    name: 'Lovable',
    category: 'Building',
    tag: 'In my stack',
    description: 'Where I go when I want to turn an idea into a working app fast, without setting up a project from scratch.',
    url: 'https://lovable.dev',
    logo: logoMap['Lovable'],
  },
  {
    name: 'NotebookLM',
    category: 'Research and learning',
    tag: 'In my stack',
    description: 'Where I dump research, papers, and notes and let it help me make sense of a pile of sources fast.',
    url: 'https://notebooklm.google',
    logo: logoMap['NotebookLM'],
  },
  {
    name: 'Perplexity',
    category: 'Research and learning',
    tag: 'In my stack',
    description: 'My first stop when I need an answer with sources attached, not just a confident sounding paragraph.',
    url: 'https://perplexity.ai',
    logo: logoMap['Perplexity'],
  },
  {
    name: 'Granola',
    category: 'Meetings',
    tag: 'In my stack',
    description: 'Sits quietly in my meetings and gives me notes I actually trust afterward, so I can stay present in the conversation.',
    url: 'https://granola.ai',
    logo: logoMap['Granola'],
  },
  {
    name: 'Manus',
    category: 'Automation',
    tag: 'In my stack',
    description: 'What I reach for when I want a task handled end to end without babysitting every step.',
    url: 'https://manus.im',
    logo: logoMap['Manus'],
  },
  {
    name: 'Canva',
    category: 'Design',
    tag: 'In my stack',
    description: 'Where I put together anything visual quickly, from social graphics to simple slide decks.',
    url: 'https://canva.com',
    logo: logoMap['Canva'],
  },
  {
    name: 'CapCut',
    category: 'Editing',
    tag: 'In my stack',
    description: 'What I actually edit video in. It\'s fast enough that editing doesn\'t turn into its own project.',
    url: 'https://capcut.com',
    logo: logoMap['CapCut'],
  },
  {
    name: 'Notion',
    category: 'Organisation',
    tag: 'In my stack',
    description: 'Where everything I\'m working on lives, from project notes to the planning behind Bankerom itself.',
    url: 'https://notion.so',
    logo: logoMap['Notion'],
  },
  {
    name: 'Wispr Flow',
    category: 'Speed',
    tag: 'Worth knowing',
    description: 'A voice-to-text tool built for people who think faster than they type. Worth trying if writing slows you down more than thinking does.',
    url: 'https://wisprflow.ai',
    logo: logoMap['Wispr Flow'],
  },
  {
    name: 'HeyGen',
    category: 'Video without filming',
    tag: 'Worth knowing',
    description: 'Creates talking head video without a camera or a studio. Useful for course content, ads, or updates without filming yourself.',
    url: 'https://heygen.com',
    logo: logoMap['HeyGen'],
  },
  {
    name: 'Synthesia',
    category: 'Video without filming',
    tag: 'Worth knowing',
    description: 'Similar territory to HeyGen, built more for corporate training and explainer video at scale.',
    url: 'https://synthesia.io',
    logo: logoMap['Synthesia'],
  },
  {
    name: 'Poppy AI',
    category: 'Content',
    tag: 'Worth knowing',
    description: 'Built for turning one piece of content into many. Worth a look if you\'re trying to stretch a single idea across platforms.',
    url: 'https://poppy.ai',
    logo: logoMap['Poppy AI'],
  },
  {
    name: 'Opus Clip',
    category: 'Content',
    tag: 'Worth knowing',
    description: 'Turns long video into short clips automatically, a good fit if you\'re sitting on footage you haven\'t repurposed.',
    url: 'https://opus.pro',
    logo: logoMap['Opus Clip'],
  },
  {
    name: 'ManyChat',
    category: 'Messaging',
    tag: 'Worth knowing',
    description: 'Automates replies and follow ups in Instagram and Messenger DMs, useful for small businesses fielding a lot of repeat questions.',
    url: 'https://manychat.com',
    logo: logoMap['ManyChat'],
  },
  {
    name: 'Fish Audio',
    category: 'Voice',
    tag: 'Worth knowing',
    description: 'AI voice generation and cloning, worth a look if you need narration or voiceover without booking a studio.',
    url: 'https://fish.audio',
    logo: logoMap['Fish Audio'],
  },
  {
    name: 'Suno',
    category: 'Music',
    tag: 'Worth knowing',
    description: 'Generates full songs from a text prompt, a fast way to get a soundtrack without licensing stock music.',
    url: 'https://suno.com',
    logo: logoMap['Suno'],
  },
  {
    name: 'MusicFX',
    category: 'Music',
    tag: 'Worth knowing',
    description: 'Google\'s AI music generation tool inside AI Studio, worth comparing against Suno.',
    url: 'https://aistudio.google.com',
    logo: logoMap['MusicFX'],
  },
  {
    name: 'Gamma',
    category: 'Presentations',
    tag: 'Worth knowing',
    description: 'Builds a slide deck from a prompt or outline, a real time saver if you dread formatting slides.',
    url: 'https://gamma.app',
    logo: logoMap['Gamma'],
  },
  {
    name: 'Kit',
    category: 'Newsletter',
    tag: 'Worth knowing',
    description: 'A newsletter and email platform built for creators, worth looking at if you\'re serious about growing a list.',
    url: 'https://kit.com',
    logo: logoMap['Kit'],
  },
  {
    name: 'Mercury',
    category: 'Business ops',
    tag: 'Worth knowing',
    description: 'Banking built for startups, a common pick once you\'re ready to separate business and personal finances.',
    url: 'https://mercury.com',
    logo: logoMap['Mercury'],
  },
  {
    name: 'Teal',
    category: 'Job hunting',
    tag: 'Worth knowing',
    description: 'Tracks job applications and helps tailor resumes, useful if you\'re job hunting and losing track of what you sent where.',
    url: 'https://tealhq.com',
    logo: logoMap['Teal'],
  },
  {
    name: 'Big Interview',
    category: 'Interviews',
    tag: 'Worth knowing',
    description: 'Structured interview practice with feedback, a solid option if you want to rehearse before the real thing.',
    url: 'https://biginterview.com',
    logo: logoMap['Big Interview'],
  },
  {
    name: 'Originality AI',
    category: 'Study',
    tag: 'Worth knowing',
    description: 'Checks writing for AI generated content and plagiarism, relevant if you\'re a student or educator who needs to verify originality.',
    url: 'https://originality.ai',
    logo: logoMap['Originality AI'],
  },
  {
    name: 'ImageFX',
    category: 'Images and video',
    tag: 'Worth knowing',
    description: 'Google\'s image generation tool inside AI Studio, worth trying if you want quick visuals without learning Midjourney.',
    url: 'https://aistudio.google.com',
    logo: logoMap['MusicFX'],
  },
  {
    name: 'VideoFX',
    category: 'Images and video',
    tag: 'Worth knowing',
    description: 'Google\'s Veo based video generation tool, still maturing but worth watching if you want short video clips from text.',
    url: 'https://aistudio.google.com',
    logo: logoMap['MusicFX'],
  },
  {
    name: 'Midjourney',
    category: 'Images and video',
    tag: 'Worth knowing',
    description: 'The tool most people mean when they say AI image generation. Still the benchmark for stylized, artistic images.',
    url: 'https://midjourney.com',
    logo: logoMap['Midjourney'],
  },
  {
    name: 'Runway',
    category: 'Images and video',
    tag: 'Worth knowing',
    description: 'A strong pick for AI video generation and editing, popular with people doing more serious video work.',
    url: 'https://runwayml.com',
    logo: logoMap['Runway'],
  },
  {
    name: 'Zapier',
    category: 'Automation',
    tag: 'Worth knowing',
    description: 'Connects apps together without code, the classic pick if you want two tools to talk to each other automatically.',
    url: 'https://zapier.com',
    logo: logoMap['Zapier'],
  },
  {
    name: 'n8n',
    category: 'Automation',
    tag: 'Worth knowing',
    description: 'An open source alternative to Zapier, worth it if you want more control or don\'t want to pay per task.',
    url: 'https://n8n.io',
    logo: logoMap['n8n'],
  },
  {
    name: 'Base44',
    category: 'Automation',
    tag: 'Worth knowing',
    description: 'Automate workflows and connect your apps without writing code, built for teams who need more flexibility than low-code tools.',
    url: 'https://base44.com',
    logo: logoMap['Base44'],
  },
]

export const bankeromMetaDescription =
  'Bankerom is a forward-deployed technology company. Engineers embed with your team to build software tools and intelligent AI systems.'

export const bankeromLearnMetaDescription =
  'Bankerom Learn — curated AI tools with honest notes, expandable playbooks, search, categories, and a short quiz to pick your starting stack.'

export const bankeromProofBadges = [
  { label: 'SCET Demo Day winner', detail: 'Claro · Democracy Tech Champion 2026' },
  { label: '16-week AI curriculum', detail: 'Navajo Technical University × UC Berkeley' },
  { label: 'Retrieval-based assistant', detail: 'Naath AI · live product' },
  { label: '200+ active users', detail: 'Jow Calendar · UC Berkeley' },
]

export const bankeromPartnerLogos = [
  { name: 'UC Berkeley', image: '/uc-berkeley.png' },
  { name: 'NYU Abu Dhabi', image: '/nyuad.jpeg' },
  { name: 'Thok Nath Research Institute', image: '/thok-nath.png' },
  { name: 'Romro Foundation', image: '/romro.png' },
]

export const bankeromRoles = [
  {
    title: 'Forward Deployed Engineer',
    description:
      'Embedded directly with your team, working inside your existing systems and workflows rather than handing off a spec. The work gets built where it\'s needed, with the people who\'ll actually use it.',
    note: 'Typical engagement: embedded for a defined project sprint, from scoping through delivery.',
    featured: true,
    interest: 'Forward Deployed Engineer',
  },
  {
    title: 'AI Engineer',
    description:
      'Designing and building AI features that do real work inside a product, from search and language tools to systems that read information and take action on a user\'s behalf.',
    interest: 'AI Engineer',
  },
  {
    title: 'ML Engineer',
    description:
      'Building models that turn messy, real world data into something usable, whether that means classifying information, predicting outcomes, or automating a task end to end. The technique fits the problem, not the reverse.',
    interest: 'ML Engineer',
  },
  {
    title: 'Data Engineer',
    description:
      'Building the pipelines and infrastructure that make data usable in the first place. Clean, structured data behind the scenes so everything built on top of it actually works.',
    interest: 'Data Engineer',
  },
  {
    title: 'AI Consultant',
    description:
      'Helping your organization cut through the noise on AI tools. What\'s actually worth adopting, what\'s hype, and how to roll it out without disrupting what already works.',
    interest: 'AI Consultant',
  },
]

export const bankeromAudience = [
  {
    title: 'Startups',
    description: 'Ship an MVP, an AI feature, or the internal tools a small team cannot hire for yet.',
    interest: 'AI Engineer',
  },
  {
    title: 'Businesses and operations teams',
    description: 'Websites, intake, dashboards, and integrations that keep daily work moving.',
    interest: 'Web development',
  },
  {
    title: 'Universities and education programs',
    description: 'Student tools, curriculum, workshops, and technical partnerships grounded in real teaching.',
    interest: 'Workshop or training',
  },
  {
    title: 'Nonprofits and community organizations',
    description: 'Service tools, reporting, and practical AI that fits capacity and context.',
    interest: 'AI Consultant',
  },
]

export const bankeromEngagementSteps = [
  {
    step: '01',
    title: 'Embed',
    description: 'We sit with your team, learn the workflow, and work inside the systems you already use.',
  },
  {
    step: '02',
    title: 'Define success',
    description: 'Written outcomes, constraints, and a scoped plan before the build starts.',
  },
  {
    step: '03',
    title: 'Build in production',
    description: 'A working use case shipped to real users, with weekly demos and sign-off.',
  },
  {
    step: '04',
    title: 'Scale and hand over',
    description: 'Documentation, training, and optional ongoing support so your team can run and extend it.',
  },
]

export const bankeromServiceToc = [
  { id: 'bankerom-ways', label: 'Ways to work' },
  { id: 'bankerom-consulting', label: 'AI systems' },
  { id: 'bankerom-web', label: 'Tools' },
  { id: 'bankerom-workshops', label: 'Workshops' },
  { id: 'bankerom-speaking', label: 'Speaking' },
]

export const bankeromServiceOutcomes = {
  consulting: [
    'A prioritized roadmap—not a generic AI strategy deck',
    'Working automations or integrations in your stack',
    'Clear ownership of data, tools, and next steps for your team',
  ],
  web: [
    'A live product or site you can show stakeholders',
    'Modern stack (React/Next.js, APIs, databases) you can extend',
    'Analytics-ready foundation for iteration after launch',
  ],
  workshops: [
    'Hands-on practice with tools your team will actually use',
    'Custom materials aligned to your workflows',
    'Follow-up resources so learning continues after the session',
  ],
}

export const bankeromProofQuotes = [
  {
    quote: 'Built for real users first: seniors finding benefits, teams scheduling by voice, and organizations running daily operations.',
    attribution: 'Bankerom product philosophy',
  },
  {
    quote: 'Curriculum structured around the Diné Philosophy of Education, with capstone work grounded in Indigenous innovation.',
    attribution: 'AI & Indigenous Innovations · Navajo Technical University',
  },
]

export const bankeromContactInterests = [
  'Forward Deployed Engineer',
  'AI Engineer',
  'ML Engineer',
  'Data Engineer',
  'AI Consultant',
  'Web development',
  'Workshop or training',
  'Speaking',
  'Not sure yet',
]

export const bankeromTopStackNames = ['ChatGPT', 'Claude', 'Cursor', 'NotebookLM', 'Granola']

/** Shorter preview on the main Bankerom page */
export const bankeromHomeLearnPreviewNames = ['ChatGPT', 'Claude', 'Cursor']

export const bankeromDefaultToolGuideSteps = [
  'Sign up or open the tool once—do not rebuild your whole workflow on day one.',
  'Pick one real task from this week (email, slide, spreadsheet row, or code file).',
  'Compare the result to what you would have done manually; keep it only if it saves time or quality.',
]

export const bankeromToolGuides = {
  ChatGPT: {
    whenToUse: 'Fast drafts, brainstorming, and quick answers when you need speed over depth.',
    steps: [
      'Start with role + goal: “You are helping me…” and one concrete output format.',
      'Paste only the context you need; ask for bullet points before long prose.',
      'Ask it to list assumptions and what it would need to be more accurate.',
    ],
  },
  Claude: {
    whenToUse: 'Longer writing, careful reasoning, and anything that needs nuance or tone control.',
    steps: [
      'Give background in one short paragraph, then the task in a numbered list.',
      'For edits, paste the draft and ask for tracked-style suggestions by section.',
      'Use follow-ups to tighten voice: “shorter,” “more direct,” “for a nonprofit audience.”',
    ],
  },
  Cursor: {
    whenToUse: 'Building and shipping code when you want AI inside your editor, not copy-paste from a chat window.',
    steps: [
      'Open the repo and describe the outcome, not just the file to change.',
      'Ask for a plan first on larger tasks, then implement step by step.',
      'Review diffs like a PR—run the app and fix one issue at a time.',
    ],
  },
  NotebookLM: {
    whenToUse: 'Research when you have PDFs, notes, or sources and need synthesis grounded in your materials.',
    steps: [
      'Upload sources and ask for a one-page summary with citations to each doc.',
      'Generate FAQs or briefing notes for meetings from the same source set.',
      'Use audio overview for a first pass, then verify claims against the sources.',
    ],
  },
  Granola: {
    whenToUse: 'Meetings when you want notes and action items without typing during the call.',
    steps: [
      'Join the meeting with Granola running; confirm mic permissions once.',
      'After the call, skim action items and assign owners in your task tool.',
      'Export key decisions to Notion or email for teammates who were not there.',
    ],
  },
}

export const bankeromConsultingItems = [
  'Setting up automation workflows so your team spends less time on repetitive tasks',
  'Auditing your current data setup and cleaning it up',
  'Helping you choose the right AI tools for your specific work instead of guessing',
  'Building custom AI features into a product or platform you already have',
  'Putting together a short term roadmap so AI adoption has a clear starting point, not just a pile of tools',
  'Ongoing support after launch, so what gets built keeps working as your needs change',
]

export const bankeromWorkshopItems = [
  'Teaching teams how to use AI tools like ChatGPT and Cursor in real workflows',
  'Flexible formats: one on one sessions, small groups, class series, in person or Zoom, or a conference talk',
  'A good fit for teams onboarding to AI, students, or organizations that want a focused session rather than an ongoing engagement',
]

export const bankeromWebExamples = [
  {
    name: 'Jow Calendar',
    shortDesc: 'a voice first AI scheduling assistant.',
    fullDesc: 'It lets people book meetings and manage their calendar by talking to it instead of clicking through menus.',
    url: 'https://jowcalendar.com',
    metric: '200+ users',
    image: '/bankerom/projects/jow-calendar.jpg',
  },
  {
    name: 'Source Church',
    shortDesc: 'a website connected to Planning Center for daily operations.',
    fullDesc: 'Visits, giving, events, and kids check-in run through tools the team already uses.',
    url: 'https://www.sourcechurchne.org/',
    image: '/bankerom/projects/source-church.jpg',
  },
  {
    name: 'Jow Nath',
    shortDesc: 'a music streaming web app for listeners, artists, and admins.',
    fullDesc: 'Live at jownath.com, with a mobile app built in Expo and Android launching first.',
    url: 'https://jownath.com',
    image: '/bankerom/projects/jow-nath.jpg',
  },
  {
    name: 'Kume\'s Kitchen',
    shortDesc: 'a booking site for a private chef and cooking classes.',
    fullDesc: 'It gives a small food business a real online presence, from menus to how clients get in touch.',
    url: 'https://kumekitchen.vercel.app',
    image: '/bankerom/projects/kumes-kitchen.jpg',
  },
  {
    name: 'Naath AI',
    shortDesc: 'a retrieval-based assistant and shared text corpus.',
    fullDesc: 'It makes a language with little mainstream tool support searchable and usable in a working AI app.',
    url: 'https://naathai.vercel.app',
    metric: '40,000+ parallel pairs',
    image: '/bankerom/projects/naath-ai.jpg',
  },
  {
    name: 'Thok Nath',
    shortDesc: 'an e-learning platform for language and lecture content.',
    fullDesc: 'It brings structured lessons, lectures, and reference material together in one place for learners.',
    url: 'https://thoknath.org',
    image: '/bankerom/projects/thok-nath-home.png',
  },
]

export const bankeromClaroExample = {
  name: 'Claro',
  shortDesc: 'a mobile-first platform helping seniors discover and apply for government benefits.',
  fullDesc: 'Won Democracy Tech Champion 2026 at UC Berkeley SCET Demo Day and went on to compete at the Collider Cup.',
  url: 'https://clarobenefits.com',
  imageType: 'photo',
  images: [
    { src: '/bankerom/claro/demo-day-team-alt.jpg', alt: 'Claro team photo at Berkeley SCET' },
    { src: '/bankerom/claro/demo-day-team.jpg', alt: 'Claro team at UC Berkeley SCET Demo Day' },
    { src: '/bankerom/claro/democracy-tech-champion-team.jpg', alt: 'Claro team winning Democracy Tech Champion 2026' },
    { src: '/bankerom/claro/democracy-tech-champion-solo.jpg', alt: 'Chuol Deng with Democracy Tech Champion trophy for Claro' },
    { src: '/bankerom/claro/democracy-tech-presenting.jpg', alt: 'Chuol presenting Claro at Democracy Tech Demo Day' },
    { src: '/bankerom/claro/democracy-tech-screen.jpg', alt: 'Claro Democracy Tech Champion 2026 presentation screen' },
  ],
  pdfLink: '/bankerom/claro/Claro_Presentation.pdf',
  pdfLabel: 'View presentation (PDF)',
}

export const bankeromProofProjects = [
  {
    title: 'Naath AI',
    type: 'Research Initiative',
    description: 'An NLP pipeline and corpus construction project for Thok Nath, the Nuer language. One of the first machine learning efforts targeting this critically under-resourced language spoken by millions across South Sudan and Ethiopia.',
    link: '/projects',
    external: false,
    buttonLabel: 'See project →',
  },
  {
    title: 'Thok Nath',
    type: 'Education Technology',
    description: 'A digital learning platform designed to teach and preserve the Nuer language for diaspora communities. Combines language instruction with cultural context to serve learners across the world.',
    link: 'https://thoknath.org',
    external: true,
    buttonLabel: 'Visit →',
  },
  {
    title: 'Romro / Bangtigow',
    type: 'Nonprofit',
    description: 'Romro Foundation is the parent organization behind Bangtigow in Education, which provides scholarships, mentorship, and academic support to Nuer youth, and the Thok Nath Research Institute. The work is built on a simple belief: sustainable development starts with investing in people, their education, and their identity.',
    link: '/#organizations',
    external: false,
    buttonLabel: 'See on this site →',
  },
]

export const quizCategories = {
  'Write and think': ['ChatGPT', 'Claude'],
  'Build or code': ['Cursor', 'Claude Code', 'Lovable'],
  'Research and learn': ['NotebookLM', 'Perplexity'],
  'Get organized': ['Notion'],
  'Make visual or video': ['Canva', 'CapCut', 'ImageFX', 'Midjourney'],
  'Run better meetings': ['Granola'],
}
