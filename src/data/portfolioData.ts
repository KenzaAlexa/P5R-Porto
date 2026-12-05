export type SceneId = 'status' | 'persona' | 'palaces' | 'oracle' | 'confidant' | 'calling';

export interface SceneMeta {
  id: SceneId;
  label: string;
  shortLabel: string;
  jp: string;
  bigTitle: string;
}

export const GAME_SCENES: SceneMeta[] = [
  { id: 'status', label: 'STATUS', shortLabel: 'STATUS', jp: 'ステータス', bigTitle: 'PHANTOM STATUS' },
  { id: 'persona', label: 'PERSONA', shortLabel: 'PERSONA', jp: 'ペルソナ', bigTitle: 'PERSONA SKILLS' },
  { id: 'palaces', label: 'PALACES', shortLabel: 'PALACES', jp: 'パレス', bigTitle: 'TARGET PALACES' },
  { id: 'oracle', label: 'ORACLE', shortLabel: 'ORACLE', jp: 'ナビ', bigTitle: 'ORACLE TERMINAL' },
  { id: 'confidant', label: 'CONFIDANT', shortLabel: 'COOP', jp: 'コープ', bigTitle: 'CONFIDANT RANKS' },
  { id: 'calling', label: 'CALLING CARD', shortLabel: 'CARD', jp: '予告状', bigTitle: 'TAKE YOUR HEART' },
];

export interface SkillItem {
  id: string;
  name: string;
  arcana: string;
  element: 'ALMIGHTY' | 'CGI / PSY' | 'CURSE' | 'NUKE' | 'ELEC' | 'BLESS';
  tier: string;
  cost: string;
  usageFocus: string;
  category: 'backend' | 'vfx' | 'cloud';
  logo: string;
  accentColor: string;
  description: string;
  comboTags: string[];
}

export interface ProjectItem {
  id: string;
  codeName: string;
  palaceTitle: string;
  title: string;
  badge: string;
  securityLevel: string;
  image: string;
  fallbackImage?: string;
  tags: { label: string; logo?: string }[];
  description: string;
  architecture: string;
  solvedProblem: string;
  liveUrl?: string;
  githubUrl?: string;
  hasVideoReel?: boolean;
  videoSources?: string[];
  vfxBreakdown?: string[];
}

export interface ExperienceItem {
  id: string;
  commitHash: string;
  branchTag: string;
  period: string;
  arcanaName: string;
  rank: number;
  role: string;
  organization: string;
  description: string;
  tags: { label: string; logo?: string }[];
}

export interface SocialStat {
  label: string;
  subLabel: string;
  rank: string;
  value: number;
}

export interface FactHighlight {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export const TECH_LOGOS: Record<string, string> = {
  'Node.js': 'assets/logos/nodejs.svg',
  Python: 'assets/logos/python.svg',
  'After Effects': 'assets/logos/aftereffects.svg',
  'Blender 3D': 'assets/logos/blender.svg',
  PHP: 'assets/logos/php.svg',
  Docker: 'assets/logos/docker.svg',
  TypeScript: 'assets/logos/typescript.svg',
  'Next.js': 'assets/logos/nextjs.svg',
  'Premiere Pro': 'assets/logos/premierepro.svg',
  HTML5: 'assets/logos/html5.svg',
  CSS3: 'assets/logos/css3.svg',
  JavaScript: 'assets/logos/javascript.svg',
};

export const PROFILE = {
  brand: 'ALDINO.',
  fullName: 'Aldino Zahri Ramadhan',
  shortName: 'Aldino',
  title: 'Backend Engineer & VFX Motion Editor',
  organization: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA',
  email: 'aldinozahri21@gmail.com',
  summary:
    'Backend developer and VFX editor at HMJ MI Politeknik Negeri Sriwijaya. I build web platforms with Node.js, Python, and PHP, and create 3D event bumpers using After Effects and Blender — including the official IT-Festival 2026 site and POSMI 3D opener.',
  socials: [
    { name: 'GitHub', url: 'https://github.com/KenzaAlexa', icon: 'assets/icons/github.svg' },
    { name: 'Instagram', url: 'https://www.instagram.com/dnwithme', icon: 'assets/icons/instagram.svg' },
    { name: 'Discord', url: 'https://discord.gg/vasF94DB', icon: 'assets/icons/discord.svg' },
  ],
};

export const HERO_ROLES = [
  'Backend Engineer',
  'VFX & Motion Editor',
  'Node.js & Python Developer',
  'Blender 3D & After Effects',
  'HMJ MI Polsri Member',
];

export const GROUNDED_HIGHLIGHTS: FactHighlight[] = [
  { id: 'org', label: 'ORGANIZATION', value: 'HMJ MI Polsri', detail: '2024 — Present' },
  { id: 'backend', label: 'CORE BACKEND', value: 'Node.js • Python', detail: 'REST APIs & PHP MVC' },
  { id: 'vfx', label: '3D & MOTION', value: 'After Effects • Blender', detail: 'Compositing & 3D' },
  { id: 'shipped', label: 'SHIPPED WORK', value: '3 Live Projects', detail: 'Web & Event VFX' },
];

export const SOCIAL_STATS: SocialStat[] = [
  { label: 'Knowledge', subLabel: 'BACKEND ARCH', rank: 'Lv.5 Erudite', value: 94 },
  { label: 'Proficiency', subLabel: 'VFX & 3D CGI', rank: 'Lv.5 Transcendent', value: 92 },
  { label: 'Guts', subLabel: 'CLOUD & DEVOPS', rank: 'Lv.5 Dauntless', value: 90 },
  { label: 'Charm', subLabel: 'MOTION DESIGN', rank: 'Lv.4 Charismatic', value: 82 },
  { label: 'Kindness', subLabel: 'TEAM DIVISION', rank: 'Lv.4 Selfless', value: 84 },
];

export const PERSONA_SKILLS: SkillItem[] = [
  {
    id: 'nodejs',
    name: 'Node.js & Express APIs',
    arcana: '00 THE FOOL',
    element: 'ALMIGHTY',
    tier: 'PRIMARY BACKEND',
    cost: 'REST & WEBSOCKETS',
    usageFocus: 'Used in IT-Fest 2026 & Web APIs',
    category: 'backend',
    logo: 'assets/logos/nodejs.svg',
    accentColor: '#539E43',
    description:
      'Building server-side APIs, event registration backends, real-time WebSocket handlers, and modular Express/TypeScript services.',
    comboTags: ['Express', 'TypeScript', 'WebSockets', 'PostgreSQL'],
  },
  {
    id: 'python',
    name: 'Python & Automation',
    arcana: 'I MAGICIAN',
    element: 'ELEC',
    tier: 'DATA & SCRIPTS',
    cost: 'ASYNC WORKERS',
    usageFocus: 'Async queues & pipeline scripts',
    category: 'backend',
    logo: 'assets/logos/python.svg',
    accentColor: '#FFD43B',
    description:
      'Writing asynchronous backend workers, task queues, and workflow automation scripts for web services and render pipelines.',
    comboTags: ['FastAPI', 'Celery', 'AsyncIO', 'Automation'],
  },
  {
    id: 'after-effects',
    name: 'After Effects & Compositing',
    arcana: 'III EMPRESS',
    element: 'CGI / PSY',
    tier: 'MOTION & VFX',
    cost: 'COMPOSITING',
    usageFocus: 'POSMI 3D Opener & Event Visuals',
    category: 'vfx',
    logo: 'assets/logos/aftereffects.svg',
    accentColor: '#9999FF',
    description:
      'Motion graphics, particle compositing, camera tracking, kinetic typography, and broadcast event opening sequences.',
    comboTags: ['Motion Tracking', 'Particles', 'Color Grading', 'Expressions'],
  },
  {
    id: 'blender',
    name: 'Blender 3D & Shaders',
    arcana: 'IV EMPEROR',
    element: 'NUKE',
    tier: '3D VISUALS',
    cost: 'CYCLES / EEVEE',
    usageFocus: '3D Modeling & Event Bumpers',
    category: 'vfx',
    logo: 'assets/logos/blender.svg',
    accentColor: '#EA7600',
    description:
      'Hard-surface modeling, procedural materials, camera choreography, and Cycles rendering for event bumpers and 3D teasers.',
    comboTags: ['3D Modeling', 'Shader Nodes', 'Cycles Render', 'Lighting'],
  },
  {
    id: 'php',
    name: 'PHP Server Architecture',
    arcana: 'V HIEROPHANT',
    element: 'CURSE',
    tier: 'WEB BACKEND',
    cost: 'MVC APPS',
    usageFocus: 'Campus Web Systems & REST DB',
    category: 'backend',
    logo: 'assets/logos/php.svg',
    accentColor: '#777BB4',
    description:
      'Server-side web development, structured MVC patterns, database integration, and REST endpoints for campus and organization sites.',
    comboTags: ['MVC Pattern', 'MySQL / PgSQL', 'REST APIs', 'Auth'],
  },
  {
    id: 'docker',
    name: 'Docker & Deployment',
    arcana: 'VII CHARIOT',
    element: 'BLESS',
    tier: 'INFRASTRUCTURE',
    cost: 'CONTAINERS',
    usageFocus: 'Nginx Reverse Proxy & Compose',
    category: 'cloud',
    logo: 'assets/logos/docker.svg',
    accentColor: '#2496ED',
    description:
      'Containerizing backend services with Docker Compose, reverse proxy setup with Nginx, and automated build/deploy pipelines.',
    comboTags: ['Docker Compose', 'Nginx', 'Linux VPS', 'CI/CD'],
  },
];

export const PALACE_PROJECTS: ProjectItem[] = [
  {
    id: 'it-fest',
    codeName: 'PALACE 01',
    palaceTitle: 'NATIONAL TECH EVENT',
    title: 'WEB IT FESTIVAL 2026',
    badge: 'BACKEND & FULL STACK',
    securityLevel: 'LIVE PRODUCTION',
    image: 'assets/images/project-ai.png',
    tags: [
      { label: 'Node.js', logo: 'assets/logos/nodejs.svg' },
      { label: 'TypeScript', logo: 'assets/logos/typescript.svg' },
      { label: 'Next.js', logo: 'assets/logos/nextjs.svg' },
    ],
    description:
      'Official platform for IT-Festival 2026 at Politeknik Negeri Sriwijaya for national competition registration, webinars, and workshops.',
    architecture: 'Next.js App Router + Node.js/TypeScript API + Event State Sync',
    solvedProblem:
      'Structured competition category routing, real-time countdown timing, and reliable registration endpoints under peak campus traffic.',
    liveUrl: 'https://hmjmi.polsri.ac.id/IT-Fest/',
    githubUrl: 'https://github.com/KenzaAlexa/it-fest-25',
  },
  {
    id: 'bumper-vfx',
    codeName: 'PALACE 02',
    palaceTitle: 'EVENT VFX REEL',
    title: 'Bumper Event & 3D Motion',
    badge: '4K VFX VIDEO',
    securityLevel: 'VIDEO SHOWCASE',
    image: 'assets/images/bumper.png',
    fallbackImage: 'assets/images/project-fintech.png',
    tags: [
      { label: 'After Effects', logo: 'assets/logos/aftereffects.svg' },
      { label: 'Blender 3D', logo: 'assets/logos/blender.svg' },
      { label: 'Premiere Pro', logo: 'assets/logos/premierepro.svg' },
    ],
    description:
      'Opening bumper teaser for POSMI HMJ MI combining 3D modeling in Blender, compositing in After Effects, and audio mixing in Premiere Pro.',
    architecture: 'Blender Cycles Multi-Pass Render -> After Effects Compositing -> LUT & Audio Mix',
    solvedProblem:
      'Separated 3D metallic text and court reflections into modular render passes to iterate lighting and optical flares rapidly for event deadlines.',
    hasVideoReel: true,
    videoSources: [
      'assets/images/statis.mp4',
      'assets/videos/vfx-reel.mp4',
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    ],
    vfxBreakdown: [
      'After Effects Compositing',
      'Blender 3D Shaders',
      'Color Grading',
      'Optical Flares',
      'Audio Mix',
    ],
  },
  {
    id: 'tourism-web',
    codeName: 'PALACE 03',
    palaceTitle: 'FRONTEND SHOWCASE',
    title: 'Indonesian Tourism Web',
    badge: 'FRONTEND WEB',
    securityLevel: 'LIVE DEMO',
    image: 'assets/images/travel.png',
    fallbackImage: 'assets/images/project-saas.png',
    tags: [
      { label: 'HTML5', logo: 'assets/logos/html5.svg' },
      { label: 'CSS3', logo: 'assets/logos/css3.svg' },
      { label: 'JavaScript', logo: 'assets/logos/javascript.svg' },
    ],
    description:
      'Responsive travel showcase highlighting Indonesian destinations and local culture using clean semantic HTML5, CSS3, and vanilla JavaScript.',
    architecture: 'Zero-Dependency Static Architecture (Semantic HTML5 + CSS3 Grid + ES6 DOM)',
    solvedProblem:
      'Achieved smooth responsive layouts across mobile and desktop screens without external JS framework overhead.',
    liveUrl: 'https://kenzaalexa.github.io/web-itsfest/#home',
    githubUrl: 'https://github.com/KenzaAlexa/web-itsfest',
  },
];

export const CONFIDANT_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    commitHash: '8f3a91b',
    branchTag: 'HEAD -> main',
    period: '2024 — PRESENT',
    arcanaName: 'HIEROPHANT • ACADEMIC DIVISION',
    rank: 10,
    role: 'Academic & Technical Division Member',
    organization: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA',
    description:
      'Coordinated campus technical initiatives, supported national IT-Festival event systems, and built web applications for student organization workflows.',
    tags: [
      { label: 'Node.js', logo: 'assets/logos/nodejs.svg' },
      { label: 'Python', logo: 'assets/logos/python.svg' },
      { label: 'PHP', logo: 'assets/logos/php.svg' },
    ],
  },
  {
    id: 'exp-2',
    commitHash: '1b02d84',
    branchTag: 'tag: v1.0.0',
    period: '2026 — PRESENT',
    arcanaName: 'FAITH • MOTION & VFX UNIT',
    rank: 10,
    role: 'Motion Graphics & VFX Editor',
    organization: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA',
    description:
      'Produced event opening bumpers, 3D title sequences, particle compositing, and video edits for official university and student organization events.',
    tags: [
      { label: 'After Effects', logo: 'assets/logos/aftereffects.svg' },
      { label: 'Premiere Pro', logo: 'assets/logos/premierepro.svg' },
      { label: 'Blender 3D', logo: 'assets/logos/blender.svg' },
    ],
  },
];
