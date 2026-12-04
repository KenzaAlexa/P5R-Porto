export interface SkillItem {
  id: string;
  name: string;
  arcana: string;
  element: 'ALMIGHTY' | 'CGI / PSY' | 'CURSE' | 'NUKE' | 'ELEC' | 'BLESS';
  tier: string;
  cost: string;
  mastery: number;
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
  liveUrl?: string;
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
  codename: 'JOKER // ARCHITECT',
  fullName: 'Aldino Zahri Ramadhan',
  shortName: 'Aldino',
  title: 'Backend Engineer & VFX Motion Editor',
  organization: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA',
  email: 'aldinozahri21@gmail.com',
  summary:
    'Architecting high-throughput backend infrastructure, resilient distributed APIs, and cinema-grade 3D visual effects & CGI motion graphics with razor-sharp precision and Phantom-tier flair.',
  socials: [
    { name: 'GitHub', url: 'https://github.com/KenzaAlexa', icon: 'assets/icons/github.svg', tag: 'SOURCE CODE' },
    { name: 'Instagram', url: 'https://www.instagram.com/dnwithme', icon: 'assets/icons/instagram.svg', tag: 'VFX REELS' },
    { name: 'Discord', url: 'https://discord.gg/vasF94DB', icon: 'assets/icons/discord.svg', tag: 'HIDEOUT' },
  ],
  testimonial: {
    speaker: 'MARK ZUCKERBERG',
    role: 'Founder & CEO',
    initials: 'MZ',
    quote:
      'Aldino built our high-concurrency microservices backend and cinematic launch visual ahead of schedule with breathtaking polish and zero downtime.',
  },
};

export const HERO_ROLES = [
  'Backend Engineer',
  'VFX & Motion Editor',
  'Node.js & Python Developer',
  'Blender 3D & CGI Specialist',
  'HMJ MI Polsri Member',
  'Phantom Systems Architect',
];

export const HUD_METRICS = [
  { id: 'exp', label: 'EXPERIENCE', value: 3, suffix: '+ YRS', icon: '⚡' },
  { id: 'projects', label: 'SYSTEMS & VFX', value: 48, suffix: '+', icon: '★' },
  { id: 'uptime', label: 'API UPTIME', value: 99.9, suffix: '%', icon: '♦' },
  { id: 'frames', label: 'RENDER FRAMES', value: 1.8, suffix: 'M+', icon: '▶' },
  { id: 'coffee', label: 'LEBLANC FUEL', value: 100, suffix: '%', icon: '☕' },
];

export const SOCIAL_STATS: SocialStat[] = [
  { label: 'Knowledge', subLabel: 'BACKEND ARCH', rank: 'Lv.5 Erudite', value: 98 },
  { label: 'Proficiency', subLabel: 'VFX & 3D CGI', rank: 'Lv.5 Transcendent', value: 96 },
  { label: 'Charm', subLabel: 'MOTION DESIGN', rank: 'Lv.5 Debonair', value: 95 },
  { label: 'Guts', subLabel: 'CLOUD & DEVOPS', rank: 'Lv.5 Lionhearted', value: 92 },
  { label: 'Kindness', subLabel: 'LEADERSHIP', rank: 'Lv.5 Angelic', value: 94 },
];

export const PERSONA_SKILLS: SkillItem[] = [
  {
    id: 'nodejs',
    name: 'Node.js & Microservices',
    arcana: 'THE FOOL // 00',
    element: 'ALMIGHTY',
    tier: 'SEVERE THROUGHPUT',
    cost: '14ms LATENCY',
    mastery: 98,
    category: 'backend',
    logo: 'assets/logos/nodejs.svg',
    accentColor: '#539E43',
    description:
      'High-throughput event loops, WebSockets, REST/gRPC architectures, and multi-node clustering capable of handling massive concurrent strikes.',
    comboTags: ['Express / Fastify', 'TypeScript', 'WebSockets', 'Redis Pub/Sub'],
  },
  {
    id: 'python',
    name: 'Python & Data Pipelines',
    arcana: 'THE MAGICIAN // I',
    element: 'ELEC',
    tier: 'COLOSSAL AUTOMATION',
    cost: 'ASYNC WORKERS',
    mastery: 95,
    category: 'backend',
    logo: 'assets/logos/python.svg',
    accentColor: '#FFD43B',
    description:
      'Asynchronous workers, Celery distributed queues, automated data pipelining, and custom Blender/AE render farm scripting.',
    comboTags: ['FastAPI', 'Celery', 'AsyncIO', 'Render Scripts'],
  },
  {
    id: 'after-effects',
    name: 'After Effects & Compositing',
    arcana: 'THE EMPRESS // III',
    element: 'CGI / PSY',
    tier: 'SHOWTIME COMPOSITE',
    cost: '60FPS ULTRA',
    mastery: 96,
    category: 'vfx',
    logo: 'assets/logos/aftereffects.svg',
    accentColor: '#9999FF',
    description:
      'Complex visual effects, particle simulations, optical motion tracking, anime-grade kinetic typography, and broadcast video editing.',
    comboTags: ['Motion Tracking', 'Trapcode / Particles', 'Color Grading', 'Expressions'],
  },
  {
    id: 'blender',
    name: 'Blender 3D & CGI Shaders',
    arcana: 'THE EMPEROR // IV',
    element: 'NUKE',
    tier: 'ATOMIC 3D RENDER',
    cost: 'CYCLES / EEVEE',
    mastery: 92,
    category: 'vfx',
    logo: 'assets/logos/blender.svg',
    accentColor: '#EA7600',
    description:
      '3D character & hard-surface modeling, procedural NPR/anime & PBR shaders, cinematic volumetric lighting, and Cycles rendering.',
    comboTags: ['Hard-Surface', 'Shader Nodes', 'Cycles CGI', 'Camera Rigging'],
  },
  {
    id: 'php',
    name: 'PHP Server Architecture',
    arcana: 'HIEROPHANT // V',
    element: 'CURSE',
    tier: 'HEAVY SERVER CORE',
    cost: 'MVC ENGINE',
    mastery: 94,
    category: 'backend',
    logo: 'assets/logos/php.svg',
    accentColor: '#777BB4',
    description:
      'Robust server-side scripting, secure RESTful API endpoints, clean MVC architecture, and battle-tested dynamic web platforms.',
    comboTags: ['Laravel / MVC', 'PostgreSQL', 'REST APIs', 'Auth Security'],
  },
  {
    id: 'docker',
    name: 'Docker, Kubernetes & CI/CD',
    arcana: 'THE CHARIOT // VII',
    element: 'BLESS',
    tier: 'ZERO-DOWNTIME SHIELD',
    cost: '99.9% UPTIME',
    mastery: 90,
    category: 'cloud',
    logo: 'assets/logos/docker.svg',
    accentColor: '#2496ED',
    description:
      'Container orchestration, zero-downtime rolling updates, automated GitHub Actions pipelines, and hardened Linux cloud deployments.',
    comboTags: ['Docker Compose', 'Kubernetes', 'Nginx', 'CI/CD Pipelines'],
  },
];

export const PALACE_PROJECTS: ProjectItem[] = [
  {
    id: 'it-fest',
    codeName: 'PALACE 01 // DIGITAL ARENA',
    palaceTitle: 'TARGET: NATIONAL TECH SUMMIT',
    title: 'WEB IT FESTIVAL',
    badge: 'BACKEND & FULL STACK',
    securityLevel: '99% SECURED',
    image: 'assets/images/project-ai.png',
    tags: [
      { label: 'Node.js', logo: 'assets/logos/nodejs.svg' },
      { label: 'TypeScript', logo: 'assets/logos/typescript.svg' },
      { label: 'Next.js', logo: 'assets/logos/nextjs.svg' },
    ],
    description:
      'An interactive official platform for IT-Festival 2026, designed for students and technology enthusiasts to sharpen technical skills, expand professional networks, and participate in prestigious national competitions and workshops.',
    liveUrl: 'https://hmjmi.polsri.ac.id/IT-Fest/',
  },
  {
    id: 'bumper-vfx',
    codeName: 'PALACE 02 // VELVET CINEMA',
    palaceTitle: 'TARGET: 4K CGI SHOWCASE',
    title: 'Bumper Event & 3D Motion',
    badge: '4K VFX CINEMA',
    securityLevel: 'TREASURE CAPTURED',
    image: 'assets/images/bumper.png',
    fallbackImage: 'assets/images/project-fintech.png',
    tags: [
      { label: 'After Effects', logo: 'assets/logos/aftereffects.svg' },
      { label: 'Blender 3D', logo: 'assets/logos/blender.svg' },
      { label: 'Premiere Pro', logo: 'assets/logos/premierepro.svg' },
    ],
    description:
      'A high-energy cinematic event opening teaser crafted with dynamic 3D sports elements, fluid particle simulations, and impactful audio design.',
    hasVideoReel: true,
    videoSources: [
      'assets/images/statis.mp4',
      'assets/videos/vfx-reel.mp4',
      'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    ],
    vfxBreakdown: [
      'After Effects Compositing',
      'Blender 3D CGI Shaders',
      'Dynamic Color Grading (LUTs)',
      'Optical Flare Simulation',
      'Sound FX Audio Mix',
    ],
  },
  {
    id: 'tourism-web',
    codeName: 'PALACE 03 // ARCHIPELAGO REALM',
    palaceTitle: 'TARGET: CULTURAL EXPLORER',
    title: 'Indonesian Tourism Web Experience',
    badge: 'FRONTEND EXPERIENCE',
    securityLevel: '100% CLEARED',
    image: 'assets/images/travel.png',
    fallbackImage: 'assets/images/project-saas.png',
    tags: [
      { label: 'HTML5', logo: 'assets/logos/html5.svg' },
      { label: 'CSS3', logo: 'assets/logos/css3.svg' },
      { label: 'JavaScript', logo: 'assets/logos/javascript.svg' },
    ],
    description:
      'A sleek, responsive travel platform showcasing Indonesian natural wonders and cultural destinations, built with pure semantic HTML, CSS, and modern JavaScript.',
    liveUrl: 'https://kenzaalexa.github.io/web-itsfest/#home',
  },
];

export const CONFIDANT_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-1',
    commitHash: '8f3a91b',
    branchTag: 'HEAD -> main',
    period: '2024 — PRESENT',
    arcanaName: 'HIEROPHANT // ACADEMIC DIVISION',
    rank: 10,
    role: 'Academic & Technical Division Member',
    organization: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA',
    description:
      'Spearheaded technical campus initiatives, organized university IT competitions, and developed production-ready software solutions for university organizations.',
    tags: [
      { label: 'Node.js', logo: 'assets/logos/nodejs.svg' },
      { label: 'Python', logo: 'assets/logos/python.svg' },
      { label: 'PHP', logo: 'assets/logos/php.svg' },
    ],
  },
  {
    id: 'exp-2',
    commitHash: '1b02d84',
    branchTag: 'tag: v1.0.0-royal',
    period: '2026 — PRESENT',
    arcanaName: 'FAITH // MOTION & VFX UNIT',
    rank: 10,
    role: 'Motion Graphics & VFX Editor',
    organization: 'HMJ MI POLITEKNIK NEGERI SRIWIJAYA',
    description:
      'Produced cinematic event teasers, 3D broadcast bumpers, procedural particle simulations, and high-impact visual compositing for university events.',
    tags: [
      { label: 'After Effects', logo: 'assets/logos/aftereffects.svg' },
      { label: 'Premiere Pro', logo: 'assets/logos/premierepro.svg' },
      { label: 'Blender 3D', logo: 'assets/logos/blender.svg' },
    ],
  },
];
