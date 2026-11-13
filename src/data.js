export const cvPdfUrl = '/Deng_Chuol_CV.pdf'
export const cvTranscriptsUrl =
  'https://drive.google.com/drive/folders/1z2ZZY5jLf4BXOaN0qevzbQcXlP_Vqyjn?usp=sharing'
export const researchPdfUrl = "/Chuol%27s%20Capstone%20Research%20Paper.pdf"

/** Compact education block aligned with the CV PDF (web CV page). */
export const cvEducationEntries = [
  {
    school: 'University of California, Berkeley',
    dates: 'Aug 2025 — Dec 2026',
    degree: 'Master of Development Engineering (AI and Data Analytics)',
    detail: 'GPA 3.965',
    bullets: [
      'Honors: National Science Foundation Fellow; Mastercard Foundation Scholar. Expected graduation December 18, 2026',
      'Coursework: Computational Social Science (A+), Back-End Web Architecture (A+), Big Data and Development (A), Design, Evaluate, and Scale Development Technologies (A), Digital Transformation of Development (A)',
      'In progress (Fall 2026): Data Mining and Analytics, Front-End Web Architecture, Human Mobility and Network Science',
    ],
  },
  {
    school: 'New York University',
    dates: 'Sept 2020 — Dec 2024',
    degree: 'B.A. in Economics',
    detail: 'Home campus: NYU Abu Dhabi',
    bullets: [
      'Study away at NYU New York, NYU Washington, D.C., and NYU Tel Aviv',
      'Economics coursework: Econometrics, Intermediate Microeconomics and Macroeconomics, Economics of Imperfect Markets',
      'Quantitative coursework: Data Analysis: Economics, Probability and Statistics, Linear Algebra, Multivariable Calculus',
    ],
  },
]

export const bioContent = `I'm Chuol Ruei Deng, a first-generation student, researcher, and builder driven by one mission: creating human-centered technology that solves real problems in development economics, education, business, and finance.

I'm pursuing a Master of Development Engineering at UC Berkeley with a concentration in AI and Data Analytics, building on an undergraduate degree in Economics from New York University. Born between South Sudan and Ethiopia, my background has given me a deep appreciation for the communities that technology too often overlooks.

Beyond the classroom, I co-founded the Romro Foundation, Bangtigow in Education, and the Thok Nath Research Institute, each built to create lasting impact through education, community engagement, and economic self-sufficiency.

I build automated systems, develop software, and lead projects where clarity and follow-through are non-negotiable — because good ideas are not enough without strong execution.`

export const researchPaper = {
  title: 'Does Digital Technology Drive Financial Inclusion? IV-Tobit and GMM Evidence from South Asia and Sub-Saharan Africa',
  abstract: `Senior thesis at New York University (2024), advised by Professor Samreen Malik. Built a 2009–2019 World Bank panel of 56 countries; estimated IV-Tobit and system GMM models on ICT and financial inclusion.`,
  abstractParagraphs: [
    `Senior thesis at New York University (2024), advised by Professor Samreen Malik. Built a 2009–2019 World Bank panel of 56 countries; estimated IV-Tobit and system GMM models on ICT and financial inclusion.`,
    `IV-Tobit models address the bounded financial-inclusion outcome and instrument endogeneity; system GMM addresses unobserved heterogeneity and reverse causality. All four ICT measures and a digitalization index positively affect financial inclusion (p<0.01), with results robust to a PCA-based index.`,
  ],
  pdfUrl: researchPdfUrl,
}

export const projects = [
  {
    title: researchPaper.title,
    tech: 'Econometrics · IV-Tobit · System GMM',
    desc: 'Senior thesis at NYU (2024): World Bank panel of 56 countries; IV-Tobit and system GMM on ICT and financial inclusion.',
    link: researchPdfUrl,
    external: false,
  },
  {
    title: 'Portfolio & Web Development',
    tech: 'React · JavaScript · CSS',
    desc: 'This portfolio site: responsive layout, contact form, and clear structure for CV, projects, and research. Built with modern tooling and attention to accessibility and performance.',
    link: '/',
    external: false,
  },
  {
    title: 'Technical & Collaborative Projects',
    tech: 'Software · Data · Team',
    desc: 'Ongoing technical and team-based projects from coursework and experience. Focus on problem-solving, clear documentation, and delivering usable results.',
    link: '/cv',
    external: false,
  },
]

export const footerSocials = [
  { label: 'GitHub', href: 'https://github.com/chuolrdeng', iconKey: 'github', ariaLabel: 'GitHub profile' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/chuolrdeng', iconKey: 'linkedin', ariaLabel: 'LinkedIn profile' },
  { label: 'Instagram', href: 'https://instagram.com/chuolrdeng', iconKey: 'instagram', ariaLabel: 'Instagram profile' },
  { label: 'Email', href: 'mailto:chuolrdeng@berkeley.edu', iconKey: 'email', ariaLabel: 'Send email' },
]

export const educationEntries = [
  {
    degree: 'Master of Development Engineering',
    field: 'AI and Data Analytics',
    school: 'University of California, Berkeley',
    years: 'Aug 2025 — Dec 2026',
    image: '/uc-berkeley.png',
    desc: 'Master of Development Engineering with a concentration in AI and Data Analytics (GPA 3.965). National Science Foundation Fellow and Mastercard Foundation Scholar. Expected graduation December 18, 2026.',
  },
  {
    degree: 'Bachelor of Arts',
    field: 'Economics',
    school: 'New York University',
    years: 'Sept 2020 — Dec 2024',
    image: '/nyuad.jpeg',
    desc: 'Bachelor of Arts in Economics. Home campus NYU Abu Dhabi, with study away at NYU New York, NYU Washington, D.C., and NYU Tel Aviv. Built a rigorous foundation in economic theory, quantitative methods, and econometrics, including senior thesis research on digital technology and financial inclusion.',
    programs: [
      {
        field: 'Economics, Mathematics, and Finance',
        school: 'NYU Stern School of Business',
        years: '2023',
        image: '/nyu_stern.jpg',
        desc: 'Completed graduate-level coursework in economics, mathematics, and finance.',
      },
      {
        field: 'Anglo-American Politics, Policy, and Public Opinion',
        school: 'New York University Washington, D.C.',
        years: '2022',
        image: '/nyu_dc.png',
        desc: 'Course with Professor Frank Luntz.',
      },
      {
        field: 'Ethnography and Field Research',
        school: 'New York University Tel Aviv',
        years: '2023',
        image: '/nyu_telaviv.png',
        desc: 'Course with Professor Mitchell Duneier (Princeton University).',
      },
      {
        field: 'Ecopoetics',
        school: 'New York University – Bangalore, India',
        years: '2024',
        image: null,
        desc: 'Interdisciplinary study exploring the relationship between ecology, culture, and society.',
      },
    ],
  },
  {
    degree: 'High School Diploma',
    field: 'Science',
    school: 'School of Tomorrow',
    years: '2016 — 2020',
    image: '/sot.jpeg',
    desc: 'Developed an early foundation in scientific reasoning, mathematics, and critical thinking that shaped a lifelong interest in research, problem solving, and understanding how systems work.',
  },
]

export const aboutBackground = [
  'I was born between South Sudan and Ethiopia, and I grew up knowing that education was the one door that could stay open when everything else closed. In 2013 I left South Sudan to stay in school. I later lived in Gambella, where the Ethiopian Education Foundation offered me a scholarship after a nationwide selection. That support took me from a refugee camp to a hostel, then to a full scholarship at NYU Abu Dhabi.',
  'I graduated from New York University with a B.A. in Economics and I am completing a Master of Development Engineering at UC Berkeley, concentrating in AI and Data Analytics. I am a National Science Foundation Fellow and a Mastercard Foundation Scholar. The work I do now — language technology, benefits access, labor-market data, teaching — comes from that path: build systems that treat overlooked communities as first-class users.',
  'I founded the Romro Foundation, a 501(c)(3) that supports education and mentorship across East Africa, and I co-founded the Thok Nath Research Institute. Through that institute I helped bring Nuer into Google Translate and collaborated with BBC World News on coverage that reached South Sudanese and Sudanese communities. I write and lead programs at International House Berkeley, and I still mentor students through Bangtigow so I am not the last person from Gambella to take that first international flight.',
]

export const aboutCoverage = [
  {
    outlet: 'UC Berkeley Development Engineering',
    title: 'Student Spotlight: Chuol Ruei Deng',
    date: '2026',
    summary: 'Berkeley profile of my Navajo Technical University internship and the AI and Indigenous innovation course I helped design.',
    href: 'https://developmentengineering.berkeley.edu/student-spotlight-chuol-ruei-deng/',
  },
  {
    outlet: 'Ethiopian Education Foundation',
    title: 'From refugee camp to NYU scholar',
    date: '2020',
    summary: 'EEF’s announcement of my fully funded NYU Abu Dhabi scholarship after I left South Sudan to stay in school.',
    href: 'https://ethiopianeducationfoundation.org/news/chuol-ruei-deng-from-refugee-camp-to-nyu-scholar/',
  },
  {
    outlet: 'Ethiopian Education Foundation',
    title: 'Chuol’s success becomes inspiration for EEF expansion',
    date: '2020',
    summary: 'How my path helped EEF launch a Gambella program for children in refugee camps along the South Sudan border.',
    href: 'https://ethiopianeducationfoundation.org/news/chuols-success-becomes-inspiration-for-eef-expansion/',
  },
  {
    outlet: 'International House Berkeley',
    title: 'How I-House Berkeley shapes culturally intelligent resident leaders',
    date: '2026',
    summary: 'Article I wrote on the Global Leadership Program and what cultural intelligence looks like in practice.',
    href: 'https://ihouse.berkeley.edu/news/how-i-house-berkeley-shapes-culturally-intelligent-resident-leaders',
  },
  {
    outlet: 'International House Berkeley',
    title: 'Living History: experiencing I-House from floor to ceiling',
    date: '2026',
    summary: 'A piece I wrote on the house’s founding idea and what it still asks of residents nearly a century later.',
    href: 'https://ihouse.berkeley.edu/news/living-history-experiencing-i-house-floor-ceiling',
  },
  {
    outlet: 'International House Berkeley',
    title: 'Resident profile: Chuol Deng, Marketing Lead',
    date: '2025',
    summary: 'I-House biography covering my role as Marketing Lead and Resident Leader.',
    href: 'https://ihouse.berkeley.edu/node/390',
  },
]

export const organizationEntries = [
  {
    name: 'Thok Nath Research Institute',
    role: 'Co-Founder and Technical Lead',
    est: '2023',
    image: '/thok-nath.png',
    desc: 'A research institute dedicated to the preservation and advancement of the Nuer language and culture through technology and linguistic research. The institute develops digital tools, builds language datasets, and creates NLP pipelines for Thok Nath — one of the most under-resourced languages in the world. Its long-term mission is to ensure the Nuer language survives and thrives in the digital age, giving the Nuer-speaking diaspora across South Sudan, Ethiopia, and beyond the infrastructure to communicate, learn, and build in their own language.',
  },
  {
    name: 'Romro Foundation',
    role: 'Founder and Executive Director',
    est: '2020',
    image: '/romro.png',
    desc: 'Romro Foundation is a registered 501(c)(3) nonprofit organization focused on providing practical educational opportunities in regions of the world where such opportunities are limited. Romro is the parent organization behind two educational initiatives. Bangtigow in Education provides scholarships, mentorship, and academic support to Nuer youth. The Thok Nath Research Institute focuses on language preservation and cultural technology. Together these programs reflect a single belief: that sustainable development starts with investing in people, their education, and their identity.',
  },
]
