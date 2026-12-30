export const PROFILE = {
  callsign: 'ASTRAL.DEV',
  name: 'Adam Bekkary',
  shortName: 'Adam Bekkary',
  role: 'Developer Web Full Stack · Graphic Designer',
  location: 'Casablanca, Morocco · Orbit Sector 01',
  availability: 'Available for Mission Assignments',
  email: 'hello@astral-dev.space',
  tagline:
    'Building full-stack web applications, scalable APIs, and bold graphic designs & brand identities across the digital galaxy.',
  bio: [
    'I am a Full-Stack Web Developer and Graphic Designer passionate about crafting fast, memorable digital products and bold visual identities. From pixel-accurate React interfaces and scalable APIs to logos, posters, and brand systems, I treat every project like a precision orbital launch.',
    'Currently blending clean code with strong visual design—exploring modern web apps, UI/UX systems, motion graphics, and creative branding. Always ready to team up on ambitious builds.',
  ],
  socials: {
    github: 'https://github.com/',
    linkedin: 'https://linkedin.com/',
    twitter: 'https://x.com/',
  },
};

export const STATS = [
  { value: '4+', label: 'Years in Orbit', detail: 'Production engineering' },
  { value: '28', label: 'Missions Launched', detail: 'Web apps & platforms' },
  { value: '99.9%', label: 'System Uptime', detail: 'Reliable deployments' },
  { value: '12+', label: 'Tech Constellations', detail: 'Frameworks & tools' },
];

export const SKILL_CLUSTERS = [
  {
    id: 'frontend',
    sector: 'Sector α',
    title: 'Frontend Propulsion',
    description: 'High-frame-rate UIs, design systems, and responsive layouts.',
    accent: '#38bdf8',
    skills: [
      { name: 'React', level: 96 },
      { name: 'TypeScript', level: 92 },
      { name: 'Next.js', level: 88 },
      { name: 'Tailwind CSS', level: 94 },
      { name: 'Framer / Motion', level: 86 },
      { name: 'HTML5 / Canvas', level: 90 },
    ],
  },
  {
    id: 'backend',
    sector: 'Sector β',
    title: 'Backend Telemetry',
    description: 'Scalable APIs, real-time sockets, and resilient databases.',
    accent: '#a78bfa',
    skills: [
      { name: 'Node.js', level: 91 },
      { name: 'Express / NestJS', level: 85 },
      { name: 'PostgreSQL', level: 87 },
      { name: 'MongoDB', level: 84 },
      { name: 'REST & GraphQL', level: 90 },
      { name: 'Redis', level: 78 },
    ],
  },
  {
    id: 'devops',
    sector: 'Sector γ',
    title: 'Orbital Infrastructure',
    description: 'Automated CI/CD pipelines, containers, and cloud hosting.',
    accent: '#2dd4bf',
    skills: [
      { name: 'Git & GitHub', level: 95 },
      { name: 'Docker', level: 82 },
      { name: 'Linux / CLI', level: 86 },
      { name: 'Vercel / Cloudflare', level: 92 },
      { name: 'CI/CD Actions', level: 83 },
      { name: 'Testing (Vitest)', level: 80 },
    ],
  },
  {
    id: 'graphic-design',
    sector: 'Sector δ',
    title: 'Graphic Design Studio',
    description: 'Brand identities, visual assets, social media creatives, and UI/UX layouts.',
    accent: '#f472b6',
    skills: [
      { name: 'Adobe Photoshop', level: 92 },
      { name: 'Adobe Illustrator', level: 89 },
      { name: 'Figma & UI/UX', level: 94 },
      { name: 'Brand Identity & Logos', level: 90 },
      { name: 'Posters & Social Media', level: 88 },
      { name: 'Motion Graphics', level: 80 },
    ],
  },
];

export const PROJECTS = [
  {
    id: 'nebula-analytics',
    code: 'MSN-01',
    title: 'Nebula Telemetry Hub',
    category: 'Full-Stack',
    year: '2026',
    status: 'Deployed',
    summary:
      'Real-time SaaS analytics dashboard streaming live metrics, anomaly alerts, and interactive cohort charts.',
    description:
      'Designed and engineered a mission-control dashboard capable of handling live WebSocket telemetry streams for 15,000+ daily events. Includes customizable widget grids, dark glassmorphic UI, instant filtering, and automated PDF/CSV mission reports.',
    highlights: [
      'Sub-120ms query latency via materialized Postgres views and Redis caching',
      'Live WebSocket event feed with pause/resume and severity filters',
      'Accessible keyboard command palette (Ctrl+K) across all views',
    ],
    tech: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets'],
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #4f46e5 55%, #1e1b4b 100%)',
    orbitColor: '#38bdf8',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'eclipse-commerce',
    code: 'MSN-02',
    title: 'Eclipse Gear Storefront',
    category: 'Frontend',
    year: '2026',
    status: 'Live',
    summary:
      'Ultra-fast headless e-commerce experience with fluid cart transitions, smart filtering, and instant search.',
    description:
      'Built a sleek sci-fi inspired apparel storefront focused on mobile performance and conversion clarity. Features instant multi-facet filtering, animated product drawers, optimistic cart state, and a frictionless checkout flow.',
    highlights: [
      '98+ Lighthouse performance score on desktop and mobile',
      'Optimistic cart sync with persistent local & server state',
      'Zero layout shift responsive gallery with custom micro-animations',
    ],
    tech: ['React', 'Vite', 'Zustand', 'Stripe API', 'CSS Grid'],
    gradient: 'linear-gradient(135deg, #8b5cf6 0%, #ec4899 58%, #311042 100%)',
    orbitColor: '#c084fc',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'kepler-notes',
    code: 'MSN-03',
    title: 'Kepler AI Workspace',
    category: 'AI / Web App',
    year: '2025',
    status: 'Beta',
    summary:
      'Collaborative markdown knowledge base with semantic search, instant summaries, and connected idea graphs.',
    description:
      'A distraction-free cosmic workspace for engineers and researchers. Write notes in Markdown, link concepts into a visual constellation map, and query your entire knowledge base using AI-powered semantic retrieval.',
    highlights: [
      'Interactive constellation graph visualizing linked documents',
      'Keyboard-first split editor with live Markdown & code preview',
      'Role-based sharing links and real-time collaboration cursors',
    ],
    tech: ['React', 'Next.js', 'Tailwind', 'Vector DB', 'OpenAI API'],
    gradient: 'linear-gradient(135deg, #14b8a6 0%, #0284c7 60%, #082f49 100%)',
    orbitColor: '#2dd4bf',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 'pulsar-cli',
    code: 'MSN-04',
    title: 'Pulsar Deploy Monitor',
    category: 'Full-Stack',
    year: '2025',
    status: 'Open Source',
    summary:
      'Lightweight status page and uptime monitor for self-hosted apps with Slack/Discord alert routing.',
    description:
      'Created an open-source monitoring console for tracking HTTP endpoints, SSL expiry, and deployment pipelines. Provides public status pages with crisp latency sparklines and instant webhook notifications when a service drifts offline.',
    highlights: [
      'Automated 60-second health probes with retry backoff',
      'Custom incident timeline and maintenance window scheduling',
      'One-command Docker deployment with lightweight SQLite option',
    ],
    tech: ['React', 'Express', 'Docker', 'SQLite', 'Chart.js'],
    gradient: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 55%, #431407 100%)',
    orbitColor: '#fbbf24',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 'solar-synth',
    code: 'MSN-05',
    title: 'Solaris Audio Visualizer',
    category: 'Creative',
    year: '2024',
    status: 'Showcase',
    summary:
      'Browser-based Web Audio synthesizer generating pulsing nebula particles synchronized to live frequencies.',
    description:
      'An experimental creative-coding playground combining Web Audio API FFT analysis with custom HTML5 Canvas particle fields. Users can upload tracks or play built-in cosmic ambient loops while tuning color palettes and gravity physics.',
    highlights: [
      'Smooth 60fps audio-reactive particle simulation on HTML5 Canvas',
      'Built-in ambient chord generator with reverb and filter controls',
      'Exportable theme presets for desktop and mobile displays',
    ],
    tech: ['React', 'Web Audio API', 'Canvas 2D', 'TypeScript'],
    gradient: 'linear-gradient(135deg, #ec4899 0%, #6366f1 55%, #0f172a 100%)',
    orbitColor: '#f472b6',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
  },
  {
    id: 'horizon-docs',
    code: 'MSN-06',
    title: 'Event Horizon UI Kit',
    category: 'Frontend',
    year: '2024',
    status: 'v2.4 Released',
    summary:
      'Accessible React component library featuring glass cards, glowing controls, tables, and dark cosmic tokens.',
    description:
      'A curated UI system engineered for dark-mode SaaS apps and developer tools. Ships with 35+ accessible primitives, keyboard navigation, CSS variable theming, and zero heavy runtime dependencies.',
    highlights: [
      'Full ARIA compliance and focus-trap support for dialogs & menus',
      'Tree-shakeable ES modules under 18kB gzipped total',
      'Interactive playground documenting every component state',
    ],
    tech: ['React', 'CSS Variables', 'Storybook', 'Vitest'],
    gradient: 'linear-gradient(135deg, #38bdf8 0%, #818cf8 55%, #1e1b4b 100%)',
    orbitColor: '#60a5fa',
    liveUrl: 'https://example.com',
    repoUrl: 'https://github.com',
    featured: false,
  },
];

export const FLIGHT_LOG = [
  {
    period: '2025 — Present',
    role: 'Senior Frontend Engineer',
    company: 'Orion Digital Labs',
    location: 'Remote',
    summary:
      'Leading frontend architecture for multi-tenant analytics products, establishing a shared React design system, and mentoring 4 engineers.',
    tags: ['React', 'TypeScript', 'Design Systems'],
  },
  {
    period: '2023 — 2025',
    role: 'Full-Stack Software Engineer',
    company: 'Atlas Cloud Systems',
    location: 'Casablanca',
    summary:
      'Built customer-facing dashboards, REST/GraphQL APIs, and automated CI/CD deployment workflows serving 40k+ active monthly users.',
    tags: ['Node.js', 'PostgreSQL', 'Next.js'],
  },
  {
    period: '2022 — 2023',
    role: 'Frontend Developer',
    company: 'Nova Creative Studio',
    location: 'Rabat',
    summary:
      'Crafted interactive marketing sites, animated product launches, and responsive React SPAs for startups across MENA and Europe.',
    tags: ['React', 'Motion', 'Tailwind'],
  },
];

export const PROJECT_CATEGORIES = ['All', 'Full-Stack', 'Frontend', 'AI / Web App', 'Creative'];
