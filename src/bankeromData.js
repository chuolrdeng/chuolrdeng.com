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
