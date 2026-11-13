import { researchPaper, researchPdfUrl } from './data'

/** Curated for home — academic credibility + industry builds */
export const selectedWork = [
  {
    id: 'thesis',
    lens: 'academic',
    eyebrow: 'Senior thesis · NYU',
    title: 'Digital technology & financial inclusion',
    outcome: 'IV-Tobit & system GMM on a 56-country World Bank panel',
    description: researchPaper.abstractParagraphs,
    tags: ['Econometrics', 'Development economics', 'Policy'],
    href: researchPdfUrl,
    external: true,
    cta: 'View paper',
  },
  {
    id: 'naath-ai',
    lens: 'industry',
    eyebrow: 'Research initiative',
    title: 'Naath AI',
    outcome: '1.5M+ Nuer–English sentence pairs for under-resourced NLP',
    description:
      'Corpus and pipeline for a RAG-based Thok Nath language model — one of the first ML efforts at scale for Nuer.',
    tags: ['Python', 'NLP', 'Corpus'],
    href: '/projects',
    external: false,
    cta: 'View builds',
  },
  {
    id: 'claro',
    lens: 'industry',
    eyebrow: 'Startup',
    title: 'CLARO',
    outcome: 'First place, UC Berkeley SCET Demo Day',
    description:
      'Mobile benefits-matching for seniors; Next.js, Supabase, and LLMs — shaped by 50+ interviews.',
    tags: ['Next.js', 'Health', 'LLM'],
    href: '/projects',
    external: false,
    cta: 'View builds',
  },
]

export const startupsProjects = [
  {
    id: 'claro',
    lens: 'industry',
    title: 'CLARO',
    type: 'Startup',
    featured: true,
    tags: ['AI', 'Benefits Access', 'Next.js', 'Supabase', 'User Research'],
    outcome: 'Won SCET Demo Day; 50+ senior interviews',
    description:
      'A mobile-first platform matching seniors to government benefits, built with Next.js, Supabase, Prisma, and LLM integration. Informed by interviews with more than 50 seniors. Won first place at UC Berkeley SCET Demo Day and advanced to the Collider Cup.',
  },
  {
    id: 'jow',
    lens: 'industry',
    title: 'JOW',
    type: 'Startup',
    featured: true,
    tags: ['AI', 'Productivity', 'Calendar Intelligence', 'Behavioral Patterns', 'Next.js'],
    outcome: '200+ active students at UC Berkeley',
    description:
      'Jow is a voice-first personal AI calendar assistant that manages scheduling through natural voice or text, automatically coordinating availability across people and calendars. Used by 200+ UC Berkeley students, it generates personalized daily briefings using calendar data, context, and behavioral patterns.',
    link: 'https://jowcalendar.com',
    external: true,
  },
  {
    id: 'naath-ai',
    lens: 'industry',
    title: 'Naath AI',
    type: 'Research Initiative',
    featured: true,
    tags: ['Python', 'NLP', 'Machine Learning', 'Corpus Building'],
    outcome: '1.5M+ parallel sentences; Thok Nath LM pipeline',
    description:
      'An NLP pipeline and 1.5M+ sentence-pair Nuer–English corpus for a RAG-based Thok Nath language model. One of the first machine learning efforts targeting this critically under-resourced language spoken by millions across South Sudan and Ethiopia.',
  },
  {
    id: 'naathcoders',
    lens: 'industry',
    title: 'NaathCoders',
    type: 'Community Initiative',
    tags: ['Education Technology', 'Mentorship', 'Nuer Community', 'Africa', 'Bootcamp'],
    outcome: 'Coding education for underserved students in Ethiopia',
    description:
      'A community-driven initiative dedicated to teaching coding and digital skills to underprivileged and underserved students in Ethiopia. It aims to expand access to technology education and empower the next generation of builders by fostering local innovation and technical capacity.',
  },
  {
    id: 'jow-nath',
    lens: 'industry',
    title: 'Jow Nath',
    type: 'Music Platform',
    tags: ['Music', 'East Africa', 'Next.js'],
    outcome: '500 signups week one · 250 active listeners',
    description:
      'A music platform for listeners in East Africa. Shipped end to end at jownath.com, with 500 signups in the first week and 250 active listeners.',
    link: 'https://jownath.com',
    external: true,
  },
  {
    id: 'naath-book',
    lens: 'industry',
    title: 'Naath Book Store',
    type: 'Platform',
    tags: ['Next.js', 'Flask', 'PostgreSQL', 'Stripe', 'Paystack'],
    outcome: '70/30 revenue split for Nuer authors',
    description:
      'A community-driven online marketplace for Nuer literature and cultural content. Built with a 70/30 revenue split designed to put earning power directly in the hands of Nuer authors and creators.',
  },
  {
    id: 'thok-nath-elearning',
    lens: 'industry',
    title: 'Thok Nath E-Learning',
    type: 'Education Technology',
    tags: ['React', 'Python', 'Education Technology'],
    outcome: '200 students · 1,000+ site visitors',
    description:
      'A digital learning platform designed to teach and preserve the Nuer language for diaspora communities, including an AI tutor. Now serving 200 students and drawing 1,000+ visitors.',
    link: 'https://thoknath.org',
    external: true,
  },
]

export const researchProjects = [
  {
    lens: 'academic',
    title: 'Unsupervised Learning on NHANES Health Data',
    outcome: 'Clustering for latent health subgroups',
    description:
      'Preprocessed NHANES demographic and clinical features for unsupervised machine learning. Applied clustering algorithms to identify latent population subgroups with similar health indicators and self-reported outcomes.',
    tags: ['Python', 'Pandas', 'scikit-learn', 'Clustering'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Unsupervised%20Learning%20on%20NHANES%20Health%20Data.ipynb',
    buttonLabel: 'View Notebook →',
  },
  {
    lens: 'academic',
    title: 'California Housing Price Prediction',
    outcome: 'Random Forest vs linear baselines',
    description:
      'Built a Random Forest regression model for California housing prices with feature engineering, cross-validation, and RMSE evaluation. Visualized predicted vs actual prices and benchmarked against linear regression baselines.',
    tags: ['Python', 'scikit-learn', 'Random Forest'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/California%20HousingPprices%20Dataset.ipynb',
    buttonLabel: 'View Notebook →',
  },
  {
    lens: 'academic',
    title: 'Animated Global Data Visualization',
    outcome: 'Rosling-style GDP / health trends',
    description:
      'Merged GDP, population, and life expectancy datasets to create a Rosling-style animated bubble chart visualizing global development trends from 2000 to 2020.',
    tags: ['Python', 'Pandas', 'Plotly'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Animated%20Global%20Data%20Visualization.ipynb',
    buttonLabel: 'View Notebook →',
  },
  {
    lens: 'academic',
    title: 'Econometrics — Baby-Profit Gap and Government Transfer Analysis',
    outcome: 'RDD & multivariate policy impacts',
    description:
      'Conducted causal analysis using t-tests, multivariate regression, and regression discontinuity to estimate treatment effects and quantify policy impacts.',
    tags: ['Python', 'Pandas', 'Statsmodels', 'Econometrics'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Baby-Profit%20Gap%20%26%20Government%20Transfer%20Analysis.ipynb',
    buttonLabel: 'View Notebook →',
  },
  {
    lens: 'academic',
    title: 'Remote Sensing — Lake Powell and Las Vegas Urban Expansion',
    outcome: 'Landsat NDVI / water area time series',
    description:
      'Mapped water area changes from 2000 to 2023 and urban growth from 2001 to 2019 using Landsat imagery, spectral indices, and NDVI-based vegetation analysis.',
    tags: ['Google Earth Engine', 'Remote Sensing', 'NDVI', 'Landsat'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Remote%20Sensing%3A%20Lake%20Powell%20%26%20Las%20Vegas%20Urban%20Expansion',
    buttonLabel: 'View Project →',
  },
  {
    lens: 'academic',
    title: 'Darfur Household Cooking Analysis',
    outcome: 'Time-series cooking & energy patterns',
    description:
      'Analyzed temperature time-series to detect cooking events across households and computed household-level energy usage and behavioral patterns.',
    tags: ['Python', 'Pandas', 'Plotly', 'Time-Series Analysis'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Darfur%20Household%20Cooking%20Analysis.ipynb',
    buttonLabel: 'View Notebook →',
  },
  {
    lens: 'academic',
    title: 'Backpack Tracking and Walking Detection',
    outcome: 'Sliding-window accelerometer events',
    description:
      'Processed accelerometer data to detect walking events using sliding-window methods and produced statistical summaries of walking duration and frequency.',
    tags: ['Python', 'Pandas', 'Numpy', 'Sliding Windows'],
    link: 'https://github.com/chuolrdeng/Research-Technical-Projects/blob/main/Research-Technical-Projects/Backpack%20Tracking%20%26%20Walking%20Detection.pdf',
    buttonLabel: 'View Report →',
  },
]

export const thesisHighlight = {
  lens: 'academic',
  eyebrow: 'Capstone · Econometrics',
  title: researchPaper.title,
  outcome: '56 countries · IV-Tobit & system GMM',
  description: researchPaper.abstractParagraphs,
  tags: ['Financial inclusion', 'ICT', 'Panel data'],
  href: researchPdfUrl,
  external: true,
  cta: 'View paper',
}
