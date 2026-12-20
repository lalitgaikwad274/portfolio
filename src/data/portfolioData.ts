import {
  BrainCircuit,
  Database,
  FileSearch,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Wallet,
  Workflow,
} from 'lucide-react'
import {
  ExperienceItem,
  NavItem,
  ProjectItem,
  SkillItem,
  StatItem,
} from '../types'

export const personalInfo = {
  name: 'Lalit Gaikwad',
  shortName: 'LG',
  role: 'React Native Developer & AI Engineer',
  location: 'PUNE, INDIA',
  email: 'lalitgaikwad274@gmail.com',
  github: 'https://github.com/lalitgaikwad274',
  linkedin: 'https://www.linkedin.com/',
  status: 'OPEN TO OPPORTUNITIES',
}

export const navItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Journey', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const stats: StatItem[] = [
  { value: '4', suffix: '+', label: 'Years in software development*' },
  { value: '30', suffix: '%', label: 'Recharge page performance improvement*' },
  { value: 'AI', suffix: '+', label: 'Mobile-first product mindset' },
  { value: '∞', label: "Curiosity for what's next" },
]

export const skills: SkillItem[] = [
  {
    icon: Smartphone,
    title: 'Mobile engineering',
    desc: 'Cross-platform apps built for speed, polish, and reliability.',
    tags: ['React Native', 'TypeScript', 'Redux Toolkit', 'React Navigation'],
  },
  {
    icon: BrainCircuit,
    title: 'Generative AI',
    desc: 'Useful AI experiences grounded in real product workflows.',
    tags: ['LLM integration', 'RAG', 'Prompt engineering', 'Whisper', 'TTS'],
  },
  {
    icon: Workflow,
    title: 'Backend systems',
    desc: 'Clean APIs and services that connect product experiences end to end.',
    tags: ['Python', 'FastAPI', 'Node.js', 'Express.js'],
  },
  {
    icon: Database,
    title: 'Data & platform',
    desc: 'Practical data layers, observability, and delivery tooling.',
    tags: ['PostgreSQL', 'MongoDB', 'Firebase', 'Docker', 'CI/CD'],
  },
]

export const projects: ProjectItem[] = [
  {
    n: '01',
    type: 'MOBILE · OFFLINE-FIRST',
    title: 'MunimJi — Smart Grocery & Billing',
    desc: 'An offline-first React Native billing and grocery inventory app with WatermelonDB local storage, barcode/camera scanning, multi-language support, and Lottie animations.',
    stack: ['React Native', 'WatermelonDB', 'React Navigation', 'Camera Kit', 'i18n'],
    icon: ShoppingBag,
    tone: 'lime',
    link: 'https://github.com/lalitgaikwad274/Grocery-Mangement',
  },
  {
    n: '02',
    type: 'AI · FULL-STACK',
    title: 'AI Resume & Job Match Analyzer',
    desc: 'A FastAPI and React + TypeScript platform combining deterministic skill matching, TF-IDF semantic similarity, and LLMs (Gemini, OpenAI) for resume analysis and career recommendations.',
    stack: ['FastAPI', 'Python', 'React', 'TypeScript', 'Gemini / OpenAI', 'SQLAlchemy'],
    icon: FileSearch,
    tone: 'violet',
    link: 'https://github.com/lalitgaikwad274/ai-resume-job-macher',
  },
  {
    n: '03',
    type: 'AI AGENT · LANGCHAIN',
    title: 'Market Research AI Agent',
    desc: 'An autonomous lead qualification and market research agent using LangChain tool-calling, Google Gemini 2.5 Flash, DuckDuckGo Search, BeautifulSoup, and Pydantic.',
    stack: ['Python', 'LangChain', 'Gemini 2.5 Flash', 'Pydantic', 'BeautifulSoup'],
    icon: Sparkles,
    tone: 'blue',
    link: 'https://github.com/lalitgaikwad274/Market-Research-AI-Agent',
  },
  {
    n: '04',
    type: 'MOBILE · FINTECH',
    title: 'Expensio — Expense Manager',
    desc: 'A cross-platform React Native & TypeScript expense tracking app backed by Firebase Auth, Redux Toolkit state management, and a Python API backend.',
    stack: ['React Native', 'TypeScript', 'Redux Toolkit', 'Firebase Auth', 'Python'],
    icon: Wallet,
    tone: 'violet',
    link: 'https://github.com/lalitgaikwad274/ExpensioApp',
  },
  {
    n: '05',
    type: 'MOBILE · TELECOM',
    title: 'Vodafone Idea (Vi)',
    desc: 'Contributed to prepaid and postpaid user journeys, API-driven experiences, offer discovery, and performance improvements in a large-scale mobile app.',
    stack: ['React Native', 'Redux Toolkit', 'REST APIs', 'Kibana'],
    icon: Smartphone,
    tone: 'lime',
    link: 'https://www.myvi.in/',
  },
  {
    n: '06',
    type: 'AI PRODUCT',
    title: 'AI Meeting Notes',
    desc: 'A voice-first notes workflow that turns recordings into searchable transcripts, concise summaries, key points, and action items.',
    stack: ['React Native', 'FastAPI', 'Whisper', 'GPT-4o', 'PostgreSQL'],
    icon: BrainCircuit,
    tone: 'blue',
    link: 'https://github.com/lalitgaikwad274/AINotesApp',
  },
]

export const experience: ExperienceItem[] = [
  {
    date: 'NOW',
    title: 'Mobile + AI Engineering',
    company: 'Independent projects & continuous learning',
    text: 'Building at the intersection of mobile product development, backend APIs, and Generative AI.',
  },
  {
    date: 'PRODUCTION',
    title: 'React Native Developer',
    company: 'Vodafone Idea (Vi) app',
    text: 'Worked across mobile journeys, offer experiences, API integrations, and app performance optimization.',
  },
]
