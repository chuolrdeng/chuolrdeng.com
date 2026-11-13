/** CV page content — keep in sync with public/Deng_Chuol_CV.pdf */

export const cvSummaryParagraphs = [
  'I am a graduate of New York University with a B.A. in Economics, currently completing a Master of Development Engineering at UC Berkeley with a concentration in AI and Data Analytics (GPA 3.965). I work at the intersection of research, software, and development: as a graduate researcher in UC Berkeley’s Digital Ecologies Lab, a lead AI engineer, and a builder of products spanning benefits access, language technology, and labor-market data. I have built NLP pipelines at Tabiya, developed AI curriculum with Navajo Technical University, and contributed research at NYU Abu Dhabi’s Center for Technology and Economic Development and the Milken Institute.',
  'Beyond academic and professional work, I founded the Romro Foundation, a 501(c)(3) supporting education and mentorship for students across East Africa, and co-founded the Thok Nath Research Institute, which advances Nuer language technology through partnerships with Google and the BBC.',
]

export const cvThesisAbstractLines = [
  'Built a 2009 to 2019 World Bank panel of 56 South Asian and Sub-Saharan African countries on ICT use and banking access.',
  'Estimated IV-Tobit models to handle the bounded financial-inclusion outcome and endogeneity, and system GMM models to address unobserved heterogeneity and reverse causality.',
  'Found that all four ICT measures and a digitalization index positively affect financial inclusion (p<0.01), with results robust to a PCA index.',
]

const cvResearchExperience = [
  {
    company: 'Digital Ecologies Lab, UC Berkeley',
    location: 'Berkeley, CA',
    title: 'Graduate Researcher. Capstone adviser: Prof. Matthew D. Potts',
    dates: 'Mar 2026 – Present',
    bullets: [
      'Built the scraping pipeline and am building an LLM-assisted classifier of U.S. news on data centers and AI infrastructure',
      'Synthesized 20+ sources on U.S. data center energy, water, and community health impacts to ground the coding design',
      'Proposed a codebook pairing Entman’s framing with Schlosberg’s environmental justice dimensions to go beyond tone scores',
      'Designing validation with versioned prompts, a human-reviewed sample, and error analysis that flags low-confidence labels',
      'Contributing NLP and sentiment analysis to the lab’s paper on how news narrates El Salvador’s digital transformation',
    ],
    tags: ['NLP', 'LLM', 'Framing Analysis', 'Environmental Justice'],
  },
  {
    company: 'The Nile Project',
    location: 'Berkeley, CA',
    title: 'Data and Web Developer',
    dates: 'May 2026 – Aug 2026',
    bullets: [
      'Collected and structured food, energy, and water nexus data from 11 Nile Basin countries for a participatory GIS platform',
      'Built the Citizen Science Resilience and Adaptation Atlas, an interactive GIS tool now used by 1,000+ people monthly',
    ],
    tags: ['GIS', 'Data', 'Civic Tech'],
  },
  {
    company: 'Tabiya (open-source labor-market project)',
    location: 'London, UK',
    title: 'Data Engineer',
    dates: 'Aug 2025 – Dec 2025',
    bullets: [
      'Built Python NLP pipelines using TF-IDF and cosine similarity to map 100+ job postings to the ESCO and KESCO taxonomies',
      'Created a Streamlit dashboard of labor-market skill patterns and automated duplicate detection to improve dataset quality',
    ],
    tags: ['Python', 'NLP', 'TF-IDF', 'Streamlit'],
  },
  {
    company: 'NYU Abu Dhabi, Center for Technology and Economic Development (CTED)',
    location: 'Abu Dhabi, UAE',
    title: 'Research Assistant, Blockchain',
    dates: 'Mar 2024 – Aug 2024',
    bullets: [
      'Researched blockchain applications for commodity markets and economic development using market datasets in Python',
      'Prototyped a blockchain-based commodity platform connecting rural farmers to businesses and resellers, piloted in Ghana',
    ],
    tags: ['Python', 'Blockchain', 'Economic Development'],
  },
  {
    company: 'Milken Institute, Center for Advancing the American Dream',
    location: 'Washington, D.C.',
    title: 'Economic Analyst Intern',
    dates: 'June 2022 – Aug 2022',
    bullets: [
      'Synthesized data from 15+ sources into reports presented to 1,000+ stakeholders, informing funding and program reach',
      'Conducted statistical analysis supporting community resource access for 300,000+ individuals across covered programs',
    ],
    tags: ['Statistical Analysis', 'Policy', 'Data'],
  },
]

const cvProfessionalExperience = [
  {
    company: 'Nashville International Center for Empowerment',
    location: 'Nashville, TN',
    title: 'Lead AI Engineer',
    dates: 'Aug 2026 – Oct 2026',
    bullets: [
      'Led the build of an AI-powered financial platform that processed and categorized invoices and receipts to track spending',
      'Architected a deterministic Python, FastAPI, and PostgreSQL calculation engine kept separate from the AI extraction layer',
      'Generated final reports and summaries only from database-verified figures, never AI-generated, so they could be trusted',
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'AI'],
  },
  {
    company: 'Path to Prosperity',
    location: 'Denver, CO',
    title: 'Development Engineer',
    dates: 'May 2025 – Dec 2025',
    bullets: [
      'Authored a 22-slide strategic deck and materials that helped secure $2M for a masterclass, student grants, and mentorship',
      'Led a full technical and brand overhaul, building a new organizational website and the supporting systems behind it',
    ],
    tags: ['Strategy', 'Web Development', 'Fundraising'],
  },
]

const cvTeachingExperience = [
  {
    company: 'Navajo Technical University, in partnership with UC Berkeley',
    location: 'Crownpoint, NM',
    title: 'AI Curriculum Developer',
    dates: 'June 2026 – July 2026',
    bullets: [
      'Created “Introduction to Artificial Intelligence and Indigenous Innovations,” built around the Diné Philosophy of Education',
      'Grounded the course in peer-reviewed and government sources, including BLS and the CARE Principles, on Navajo AI impacts',
      'Built a 16-week course on bias, data sovereignty, synthetic media, and AI policy; presented to students and NTU administration',
    ],
    tags: ['Curriculum Design', 'Indigenous Education', 'AI Ethics'],
  },
  {
    company: 'MIT Emerging Talent Program',
    location: 'Boston, MA',
    title: 'Project Coordinator',
    dates: 'Oct 2021 – May 2022',
    bullets: [
      'Trained 30+ refugee learners in programming, data analysis, and technology skills through the MIT Emerging Talent program',
      'Coordinated multi-organization programs to expand refugee education, digital literacy, and technical skill development',
    ],
    tags: ['Education Technology', 'Mentorship'],
  },
]

const cvSelectedProjects = [
  {
    company: 'CLARO',
    location: 'Berkeley, CA',
    title: 'Co-founder and Product Engineer',
    dates: 'Sept 2026 – Present',
    bullets: [
      'Building a mobile-first platform matching seniors to government benefits with Next.js, Supabase, Prisma, and LLM integration',
      'Conducted user research with my team, interviewing more than 50 seniors, the intended users of the benefits platform',
      'Won 1st place at UC Berkeley SCET Demo Day with a 6-person CLARO team, then advanced to the Collider Cup competition',
    ],
    tags: ['Next.js', 'Supabase', 'Prisma', 'LLM'],
  },
  {
    company: 'Naath AI',
    location: 'Berkeley, CA',
    title: 'AI and Software Engineer',
    dates: 'Mar 2026 – Present',
    bullets: [
      'Built and structured a parallel 1.5M+ sentence-pair Nuer and English corpus for a RAG-based Thok Nath language model',
      'Created thoknath.org, a Nuer e-learning platform with an AI tutor, now serving 200 students and drawing 1,000+ visitors',
      'Shipped jownath.com end to end, a music app used in East Africa with 500 signups in its first week and 250 active listeners',
    ],
    tags: ['NLP', 'RAG', 'Next.js', 'Corpus Building'],
  },
  {
    company: 'Jow Calendar',
    location: 'Berkeley, CA',
    title: 'AI Engineer',
    dates: 'Feb 2026 – Present',
    bullets: [
      'Launched a full-stack AI calendar with LLM integration, used by 200+ UC Berkeley students, built with Next.js and Supabase',
      'Engineered booking and group scheduling on Supabase Realtime with syncToken incremental sync, cutting load and latency',
    ],
    tags: ['Next.js', 'Supabase', 'LLM', 'Realtime'],
  },
]

/** Web CV experience order: research → build → professional → teaching */
export const cvExperienceGroups = [
  { id: 'research', navLabel: 'Research', title: 'Research Experience', items: cvResearchExperience },
  { id: 'projects', navLabel: 'Projects', title: 'Selected Projects', items: cvSelectedProjects },
  { id: 'professional', navLabel: 'Professional', title: 'Professional Experience', items: cvProfessionalExperience },
  { id: 'teaching', navLabel: 'Teaching', title: 'Teaching and Mentoring', items: cvTeachingExperience },
]

/** Show full role detail on the web CV (site is the primary view). */
export const cvWebBulletLimit = Infinity

export const cvSkillGroups = [
  { label: 'Programming and Data', skills: ['Python', 'pandas', 'NumPy', 'scikit-learn', 'statsmodels', 'Stata', 'R', 'SQL', 'PostgreSQL', 'Git', 'ETL'] },
  { label: 'Econometrics and ML', skills: ['IV-Tobit', 'System GMM', 'RDD', 'Time Series', 'Supervised Learning', 'Clustering', 'NLP'] },
  { label: 'AI and LLM Tools', skills: ['Claude', 'ChatGPT', 'Gemini', 'GitHub Copilot', 'Cursor AI', 'Claude Code', 'Codex', 'RAG', 'LLM Integration'] },
  { label: 'Web and Visualization', skills: ['TypeScript', 'React', 'Next.js', 'Node.js', 'FastAPI', 'Flask', 'Supabase', 'Prisma', 'REST APIs', 'Plotly', 'Streamlit'] },
  { label: 'Geospatial & Office', skills: ['Google Earth Engine', 'GIS', 'Excel', 'Word', 'PowerPoint'] },
]

export const cvRoleCount = cvExperienceGroups.reduce((total, group) => total + group.items.length, 0)

export const cvAwards = [
  { name: 'National Science Foundation Fellowship', detail: 'NSF Fellow' },
  { name: 'Mastercard Foundation Scholars Program', detail: '2% acceptance rate', rate: 2 },
  { name: 'New York University Scholarship', detail: '$325,000 · 4% acceptance rate', rate: 4 },
  { name: 'Ethiopian Education Foundation Scholarship', detail: '2% acceptance rate', rate: 2 },
  { name: 'Africa Young Leader Award', detail: 'Recognition' },
  { name: '1st Place, UC Berkeley SCET Demo Day', detail: 'CLARO' },
]

export const cvLanguages = [
  { lang: 'Nuer', level: 'Native' },
  { lang: 'English', level: 'Fluent' },
  { lang: 'Amharic', level: 'Fluent' },
]

export const cvLeadership = [
  {
    org: 'International House Berkeley',
    location: 'Berkeley, CA',
    role: 'Technical and Marketing Lead',
    dates: 'Sept 2025 — Present',
    stats: [
      { target: 150, suffix: '+', label: 'attendees reached across promoted campus events' },
      { target: 5000, suffix: '+', label: 'combined reads on published I-House articles' },
    ],
    desc: 'Led UI/UX and marketing for house programs, promoting 11 events that reached 150+ attendees across the Berkeley campus, and wrote two articles covering International House programs.',
  },
  {
    org: 'Thok Nath Research Institute',
    location: 'Addis Ababa, Ethiopia',
    role: 'Co-Founder and Technical Lead',
    dates: 'Oct 2023 — Present',
    stats: [
      { target: 6, suffix: 'M', label: 'Nuer speakers reached via Google Translate' },
      { target: 2, suffix: 'M', label: 'South Sudanese reached via BBC World News' },
    ],
    desc: 'Partnered with Google to integrate Nuer into Google Translate, expanding digital language access for 6 million Nuer speakers, and collaborated with BBC World News on Nuer document translation.',
  },
  {
    org: 'Romro Foundation (501(c)(3))',
    location: 'Dover, DE',
    role: 'Founder and Executive Director',
    dates: 'Aug 2020 — Present',
    stats: [
      { target: 300, label: 'students reached across East Africa', suffix: '+' },
    ],
    descExtra: 'Partnerships with NYU Abu Dhabi and African Leadership University',
    desc: 'Founded a nonprofit reaching 300+ students across East Africa with education programs and mentorship pathways, and forged university partnerships that expand higher education access region-wide.',
  },
]
