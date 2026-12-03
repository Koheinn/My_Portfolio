export const radarSkills = [
  { subject: 'Full-Stack', score: 92 },
  { subject: 'TypeScript', score: 90 },
  { subject: 'React / Next', score: 91 },
  { subject: 'Node / APIs', score: 88 },
  { subject: 'Cloud / DevOps', score: 78 },
  { subject: 'AI / ML', score: 80 },
] as const;

export const capabilityAreas = [
  {
    title: 'Frontend & Mobile',
    skills: [
      'React 18 & Next.js app architecture',
      'TypeScript-first UI systems',
      'Responsive, accessible interfaces',
      'React Native mobile experiences',
      'Motion & interaction with Framer Motion',
    ],
    color: 'border-brand/30 hover:border-brand',
    gradient: 'from-brand/10 to-transparent',
  },
  {
    title: 'Backend & APIs',
    skills: [
      'Node.js & Express services',
      'REST API design & validation',
      'SQL & NoSQL data modeling',
      'Auth, sessions, and secure endpoints',
      'Python services when the problem fits',
    ],
    color: 'border-cyan-400/30 hover:border-cyan-400',
    gradient: 'from-cyan-400/10 to-transparent',
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      'Docker containerization',
      'CI-friendly build pipelines',
      'Vercel & Node deployment patterns',
      'Environment & secret hygiene',
      'Monitoring basics for shipped apps',
    ],
    color: 'border-emerald-400/30 hover:border-emerald-400',
    gradient: 'from-emerald-400/10 to-transparent',
  },
  {
    title: 'AI / ML (supporting)',
    skills: [
      'Practical ML fundamentals',
      'LLM feature integration',
      'Prompting & RAG awareness',
      'Data-informed product decisions',
      'Responsible use of AI tooling',
    ],
    color: 'border-sky-400/30 hover:border-sky-400',
    gradient: 'from-sky-400/10 to-transparent',
  },
] as const;

export const architectureNodes = [
  { id: 'client', label: 'React / Next.js Client', x: 18, y: 18, type: 'client' },
  { id: 'mobile', label: 'React Native', x: 50, y: 12, type: 'client' },
  { id: 'admin', label: 'Admin / Dashboards', x: 82, y: 18, type: 'client' },
  { id: 'api', label: 'Node.js / Express API', x: 50, y: 38, type: 'api' },
  { id: 'auth', label: 'Auth & Sessions', x: 22, y: 55, type: 'security' },
  { id: 'db', label: 'SQL / NoSQL Stores', x: 50, y: 58, type: 'data' },
  { id: 'cache', label: 'Cache & Queues', x: 78, y: 55, type: 'data' },
  { id: 'ai', label: 'AI Feature Layer', x: 28, y: 78, type: 'ai' },
  { id: 'ci', label: 'CI / Docker', x: 55, y: 82, type: 'ops' },
  { id: 'deploy', label: 'Vercel / Cloud Deploy', x: 82, y: 78, type: 'ops' },
] as const;

export const architectureEdges = [
  { source: 'client', target: 'api' },
  { source: 'mobile', target: 'api' },
  { source: 'admin', target: 'api' },
  { source: 'api', target: 'auth' },
  { source: 'api', target: 'db' },
  { source: 'api', target: 'cache' },
  { source: 'api', target: 'ai' },
  { source: 'auth', target: 'db' },
  { source: 'api', target: 'ci' },
  { source: 'ci', target: 'deploy' },
  { source: 'ai', target: 'deploy' },
] as const;
