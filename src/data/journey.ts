export type JourneyItem = {
  year: string;
  title: string;
  institution: string;
  desc: string;
  type: 'Education' | 'Certification' | 'Training' | 'Goal';
  icon: 'graduation' | 'code' | 'cloud' | 'brain' | 'layout' | 'book' | 'container' | 'chart';
};

export const journeyItems: JourneyItem[] = [
  {
    year: 'Goal',
    title: 'AWS Certified Data Engineer Associate',
    institution: 'Amazon Web Services',
    desc: 'Optional cloud credential to deepen infrastructure fluency alongside software engineering work.',
    type: 'Goal',
    icon: 'cloud',
  },
  {
    year: 'Present',
    title: 'Bachelor of Computer Science',
    institution: 'Stamford International University',
    desc: 'Expected November 2026. Building depth in software engineering, systems, and applied computing.',
    type: 'Education',
    icon: 'graduation',
  },
  {
    year: 'Certification',
    title: 'Node and Express Essentials',
    institution: 'Coursera',
    desc: 'Server-side JavaScript, routing, middleware, and API fundamentals with Node and Express.',
    type: 'Certification',
    icon: 'code',
  },
  {
    year: 'Certification',
    title: 'Introduction to Containers w/ Docker, Kubernetes & OpenShift',
    institution: 'Coursera',
    desc: 'Container fundamentals and orchestration concepts for shipping portable applications.',
    type: 'Certification',
    icon: 'container',
  },
  {
    year: 'Certification',
    title: 'Advanced Learning Algorithms',
    institution: 'Coursera / DeepLearning.AI',
    desc: 'Neural networks, decision trees, and practical machine learning workflows.',
    type: 'Certification',
    icon: 'brain',
  },
  {
    year: 'Certification',
    title: 'The Power of Statistics',
    institution: 'Coursera',
    desc: 'Statistical reasoning for data-informed product and engineering decisions.',
    type: 'Certification',
    icon: 'chart',
  },
  {
    year: 'Certification',
    title: 'Go Beyond the Numbers: Translate Data into Insights',
    institution: 'Coursera',
    desc: 'Turning analysis into clear insights stakeholders can act on.',
    type: 'Certification',
    icon: 'chart',
  },
  {
    year: 'Training',
    title: 'Web Applications Development',
    institution: 'Fairway',
    desc: 'Full-stack web development practice across modern JavaScript frameworks and APIs.',
    type: 'Training',
    icon: 'layout',
  },
  {
    year: 'Training',
    title: 'Computer Programming',
    institution: 'KBTC',
    desc: 'Foundational programming skills and software development discipline.',
    type: 'Training',
    icon: 'code',
  },
  {
    year: 'Foundation',
    title: 'NCC Education Diplomas in Computing',
    institution: 'NCC Education',
    desc: 'Structured computing pathway covering core computer science and software development.',
    type: 'Education',
    icon: 'book',
  },
];
