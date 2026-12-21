/**
 * Profile, résumé and project copy. Coursework, demos and Q&A live in adjacent content files.
 */
import type {
  CaseStudy,
  Education,
  Metric,
  Profile,
  Project,
  Role,
  SkillGroup,
} from './types';

const GITHUB_USER = 'divyagopalnadar';

export const profile: Profile = {
  name: 'Divya Gopal',
  role: 'Senior Software Engineer · AI & ML',
  location: 'San Francisco, CA',
  availability: 'Open to work',
  summary:
    'I build tools that help people make sense of complex data. Over the past decade, I’ve led frontend projects, built full-stack privacy workflows and shipped an AI assistant for security analysts.',
  contactNote:
    'I’m open to frontend, full-stack, AI/ML and forward-deployed engineering roles, as well as ' +
    'technical leadership and engineering management. Email is the fastest way to reach me.',
  email: 'divyagopalnadar@gmail.com',
  linkedin: 'https://www.linkedin.com/in/divyagopalnadar',
  github: `https://github.com/${GITHUB_USER}`,
};

export const sections = {
  work: 'Selected work',
  lab: 'AI/ML Lab',
  playground: 'UI Playground',
  projects: 'Projects',
  experience: 'Experience',
  skills: 'Skills & education',
  contact: 'Let’s talk',
};

export const story = [
  {
    scene: 'responsive',
    chapter: '2014 – 2019 · Wipro',
    title: 'From desktop to mobile',
    text: 'At Wipro, I built responsive interfaces for more than 25 Thames Water applications. My job was to make each one work just as well on a small screen.',
  },
  {
    scene: 'workflow',
    chapter: '2019 – 2022 · Morae',
    title: 'Following a privacy request',
    text: 'At Morae, I built a way to track each privacy request from intake to completion. Automating the workflow cut processing time by 90%.',
  },
  {
    scene: 'search',
    chapter: '2022 – 2026 · Fortinet',
    title: 'Searching security data',
    text: 'I built the search interface, filters and SQL console that analysts use to explore large datasets in FortiSIEM. The suite generated over $2M in new revenue.',
  },
  {
    scene: 'assistant',
    chapter: 'Fortinet · FortiAI',
    title: 'One token at a time',
    text: 'With FortiAI, analysts could ask questions in plain language. I used WebSockets to put each piece of the answer on screen as it arrived.',
  },
  {
    scene: 'models',
    chapter: '2026 · Westcliff University',
    title: 'Behind the models',
    text: 'In my graduate ML project, our team predicted financial distress and delivery risk. I built a console where you can trace each figure back to its source.',
  },
] as const;

export const metrics: Metric[] = [
  { value: '10', suffix: '+', label: 'Years in enterprise SaaS' },
  { value: '$2M', suffix: '+', label: 'New revenue at Fortinet' },
  { value: '90', suffix: '%', label: 'Faster privacy requests at Morae' },
  { value: '~30', suffix: '%', label: 'Higher team velocity at Fortinet' },
];

export const caseStudies: CaseStudy[] = [
  {
    id: 'fortisiem-exploration',
    org: 'Fortinet · FortiSIEM',
    icon: 'layers',
    title: 'Data exploration suite',
    summary:
      'Federated Search, ClickHouse-backed query filtering and a SQL Console, so SOC analysts can ' +
      'query and slice very large security datasets from one place.',
    outcome: 'More than $2M in incremental product revenue.',
    flow: [
      { label: 'Query builder', detail: 'Analysts can start with filters or write SQL directly. I built both paths into the same workspace.' },
      { label: 'Search & filtering', detail: 'Federated Search brings sources together. ClickHouse handles filtering so the browser can work with a smaller result set.' },
      { label: 'Results table', detail: 'I split the results into pages and reused the table controls across views so analysts could refine a search without learning a new interface.' },
    ],
    highlights: [
      'Designed and shipped the frontend from design through release',
      'Kept large result sets responsive while filtering and paging',
      'Built reusable query and table components that later features adopted',
    ],
    stack: ['Angular', 'TypeScript', 'ClickHouse', 'SQL'],
  },
  {
    id: 'fortiai-assistant',
    org: 'Fortinet · FortiAI',
    icon: 'spark',
    title: 'AI assistant for security analysts',
    summary:
      'An in-product assistant for security analysts. Answers from Azure OpenAI-backed services ' +
      'stream into the UI token by token over WebSockets.',
    outcome: 'Security analysts get streaming answers inside FortiSIEM.',
    flow: [
      { label: 'Analyst question', detail: 'I added the assistant to FortiSIEM so analysts could ask a question while investigating an event.' },
      { label: 'Azure OpenAI', detail: 'The product’s AI service generates the answer. My part was connecting that service to the analyst’s workspace.' },
      { label: 'WebSocket stream', detail: 'I rendered each piece of the response as it arrived so analysts could start reading while the model was still generating text.' },
    ],
    highlights: [
      'Streaming response rendering over WebSockets',
      'Redesigned the Parsers module end to end for AI-assisted parser creation',
      'Integrated FortiSOAR playbooks so analysts never leave FortiSIEM',
    ],
    stack: ['Angular', 'Azure OpenAI', 'WebSockets'],
  },
  {
    id: 'morae-dsar',
    org: 'Morae',
    icon: 'workflow',
    title: 'Privacy request automation',
    summary:
      'A platform that automates data subject access requests (DSARs), with self-service onboarding ' +
      'and a workflow view that shows each request’s status from start to finish.',
    outcome: '90% faster processing and about 74% lower operating cost.',
    flow: [
      { label: 'Self-service intake', detail: 'I built onboarding and request intake in Angular so teams could start a privacy request themselves.' },
      { label: 'Request workflow', detail: 'I used Node.js, Express and MongoDB to automate the steps and keep track of each request.' },
      { label: 'Status view', detail: 'The workflow view showed which requests still needed attention. It helped cut operational effort by about 70%.' },
    ],
    highlights: [
      'Designed and delivered the platform on the MEAN stack',
      'Workflow visualization cut operational effort by about 70%',
      'Shipped from design to release with QA and DevOps',
    ],
    stack: ['Angular', 'Node.js', 'Express', 'MongoDB'],
  },
  {
    id: 'ge-transportation',
    org: 'Wipro · GE Transportation',
    context: 'Senior Project Engineer · Sep 2018 – Nov 2019',
    icon: 'cloud',
    title: 'Legacy application migration to AWS',
    summary: 'I helped GE Transportation decide how to move legacy applications to AWS, from mapping the existing systems to designing their cloud architecture.',
    outcome: 'Application performance improved by about 35%.',
    flow: [
      { label: 'Discovery', detail: 'I used Device42 and CAST Highlight to assess the applications and the infrastructure they ran on.' },
      { label: 'Migration plan', detail: 'I evaluated migration options for each application and drew up the architecture it would need on AWS.' },
      { label: 'AWS migration', detail: 'I worked with the migration team to move the applications onto AWS and improve performance.' },
    ],
    highlights: [
      'Compared the existing architecture with the proposed AWS design',
      'Helped the migration team plan for growth in application demand',
    ],
    stack: ['AWS', 'Device42', 'CAST Highlight'],
  },
  {
    id: 'shell',
    org: 'Wipro · Shell',
    context: 'Senior Project Engineer · Nov 2015 – Oct 2018',
    icon: 'pulse',
    title: 'Production reliability and automation',
    summary: 'I built interfaces for five Shell web applications and led investigations into recurring production issues.',
    outcome: 'Recurring production incidents fell by about 70%.',
    flow: [
      { label: 'Incident review', detail: 'I managed incident and problem tickets for the web applications using ITIL practices.' },
      { label: 'Root cause', detail: 'I led the investigation into major incidents to identify the underlying problems behind repeat failures.' },
      { label: 'Fix and release', detail: 'I worked on fixes, tested the changes and managed change tickets through implementation.' },
    ],
    highlights: [
      'Automated repetitive tasks and reporting, reducing manual effort by 67%',
      'Trained and mentored four engineers',
    ],
    stack: ['Web applications', 'ITIL', 'Root cause analysis'],
  },
  {
    id: 'thames-water',
    org: 'Wipro · Thames Water',
    context: 'Project Engineer · Dec 2014 – Oct 2015',
    icon: 'devices',
    title: 'Responsive operational dashboards',
    summary: 'I turned the design team’s wireframes into interactive dashboards that let Thames Water staff explore operational data on phones, tablets and desktops.',
    outcome: 'Responsive interfaces across 25+ enterprise applications.',
    flow: [
      { label: 'Wireframes', detail: 'I started with the UX team’s wireframes and mockups for the application screens.' },
      { label: 'Interactive UI', detail: 'I built the layouts in HTML and CSS and used JavaScript to make the dashboards interactive.' },
      { label: 'Device support', detail: 'I adapted the dashboards for mobile and tablet apps as well as desktop browsers.' },
    ],
    highlights: [
      'Built cross-browser interfaces for enterprise websites',
      'Delivered dashboards for hybrid mobile applications',
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Responsive design'],
  },
];

export const projects: Project[] = [
  {
    id: 'cerop',
    title: 'CEROP Risk Console',
    year: 2026,
    context: 'Applied ML · Westcliff University · Team of four',
    summary:
      'I built a decision console that keeps two risks separate. Compare financial distress across 6,819 firms and late deliveries across 171,962 orders, then see how the cutoff changes which orders get flagged.',
    highlights: [
      'For our AIT 506 team project, I integrated both data pipelines and connected each figure to its notebook output or report table.',
      'The console lets you pin one of 81 validation cutoffs and compare its precision, recall and F1 with another.',
      'On the held-out test set, changing the cutoff from 0.50 to 0.39 raised recall from 62.9% to 84.9%.',
    ],
    stack: ['Random Forest', 'XGBoost', 'React 19', 'TypeScript', 'SVG charts', 'Vitest'],
    image: {
      src: '/projects/cerop.jpg',
      alt: 'CEROP Risk Console overview comparing the financial layer, 25 of 44 bankrupt firms caught, with the operations layer, 84.9% of late orders caught',
    },
    links: [
      { label: 'Explore thresholds', href: 'https://divyagopalnadar.github.io/cerop-console/#/operations' },
      { label: 'Source', href: `https://github.com/${GITHUB_USER}/cerop-console` },
    ],
  },
  {
    id: 'aurel-studio',
    title: 'Aurél Studio',
    year: 2026,
    context: 'Full-stack commerce',
    summary:
      'A fashion storefront with two ways to run the same catalog. Shoppers can narrow the collection by size, availability and price, then save their selections in a persistent bag.',
    highlights: [
      'In server mode, Prisma backs the REST API and admin edits refresh product pages.',
      'The GitHub Pages demo reads the same collection from JSON without a database.',
      'The bag keeps each size and color combination on a separate line.',
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS 4', 'Prisma', 'sharp'],
    image: {
      src: '/projects/aurel-studio.jpg',
      alt: 'Aurél Studio home page with the headline Quiet pieces, made to be lived in, and a featured wool overcoat',
    },
    links: [
      { label: 'Browse collection', href: `https://${GITHUB_USER}.github.io/aurel-studio/#collection` },
      { label: 'Source', href: `https://github.com/${GITHUB_USER}/aurel-studio` },
    ],
  },
  {
    id: 'harvest-lane',
    title: 'Harvest Lane',
    year: 2026,
    context: 'Frontend modernization · Originally VitaPure',
    summary:
      'I rebuilt a produce storefront in Angular 22. Shoppers can compare different pack sizes by price per 100 g, share a filtered catalog and keep their basket between visits.',
    highlights: [
      'The catalog sorts by net weight before rounding unit prices for display.',
      'Angular signals keep quantities in sync between product cards, the basket drawer and checkout.',
      'Lazy routes and deferred rendering keep the initial download near 104 kB. Playwright exercises the demo checkout.',
    ],
    stack: ['Angular 22', 'Signals', 'Signal Forms', 'Angular CDK', 'SCSS', 'Vitest', 'Playwright'],
    image: {
      src: '/projects/harvest-lane.jpg',
      alt: 'Harvest Lane home page with the headline A wide variety of different fruits and a smoothie hero image',
    },
    links: [
      { label: 'Compare prices', href: `https://${GITHUB_USER}.github.io/harvest-lane/shop/fresh-fruit?sort=unit-price` },
      { label: 'Source', href: `https://github.com/${GITHUB_USER}/harvest-lane` },
    ],
  },
  {
    id: 'nft-minter',
    title: 'NFT Minter',
    year: 2023,
    context: 'Solana Devnet · Wallet prototype',
    summary:
      'An interactive avatar gallery and wallet connection prototype. You can preview five avatars before connecting a wallet. Minting is unavailable in this demo.',
    highlights: [
      'The gallery works without a wallet and keeps the current avatar selected across connection changes.',
      'The Solana wallet adapter handles account selection on Devnet. The interface shows connection status and a shortened address.',
    ],
    stack: ['Next.js', 'TypeScript', 'Solana web3.js', 'Chakra UI'],
    image: {
      src: '/projects/nft-minter.jpg',
      alt: 'Buildoors gallery with five illustrated avatar choices and an optional Solana Devnet wallet connection',
    },
    links: [{ label: 'Source', href: `https://github.com/${GITHUB_USER}/nft-minter` }],
  },
];

export const experience: Role[] = [
  {
    id: 'fortinet',
    stack: ['Angular', 'TypeScript', 'ClickHouse', 'WebSockets', 'Azure OpenAI'],
    company: 'Fortinet',
    title: 'Senior Software Developer',
    location: 'Sunnyvale, CA',
    start: 'Nov 2022',
    end: 'Aug 2026',
    highlights: [
      'Designed and shipped FortiSIEM’s data exploration suite, adding more than $2M in revenue.',
      'Shipped FortiAI’s analyst assistant with real-time streaming over WebSockets.',
      'Migrated core modules from AngularJS to Angular during a full product redesign.',
      'Led frontend initiatives and mentored engineers; team velocity rose about 30%.',
    ],
  },
  {
    id: 'morae',
    stack: ['Angular', 'Node.js', 'Express', 'MongoDB'],
    company: 'Morae',
    title: 'Senior Software Developer',
    location: 'Bangalore, India',
    start: 'Nov 2019',
    end: 'Jun 2022',
    highlights: [
      'Built a DSAR automation platform: 90% faster processing, about 74% lower cost.',
      'Self-service onboarding and workflow views reduced operational effort by about 70%.',
      'Cut time to market by about 20% on enterprise SaaS features.',
    ],
  },
  {
    id: 'wipro',
    stack: ['Responsive UI', 'AWS', 'Production support'],
    company: 'Wipro Technologies',
    title: 'Senior Project Engineer',
    location: 'Bangalore, India',
    start: 'Dec 2014',
    end: 'Nov 2019',
    highlights: [
      'Improved performance about 35% for GE Transportation apps through AWS migrations.',
      'Reduced recurring production incidents about 70% for Shell; mentored 4 engineers.',
      'Delivered responsive interfaces for 25+ Thames Water enterprise applications.',
    ],
  },
];

export const skills: SkillGroup[] = [
  { label: 'Languages', items: ['TypeScript', 'JavaScript', 'Python', 'HTML', 'CSS / SCSS', 'SQL'] },
  {
    label: 'Frontend',
    items: ['Angular', 'React', 'Next.js', 'Material UI', 'Component libraries'],
  },
  { label: 'Data visualization', items: ['Highcharts', 'D3.js', 'Large-dataset rendering'] },
  {
    label: 'AI & ML',
    items: [
      'Azure OpenAI',
      'LLM product UX',
      'Response streaming',
      'Supervised learning',
      'XGBoost',
      'Model evaluation',
      'PyTorch',
      'TensorFlow',
      'scikit-learn',
      'RAG',
    ],
  },
  { label: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'MongoDB', 'Prisma'] },
  { label: 'Practices', items: ['Unit & E2E testing', 'Code review', 'AWS'] },
  { label: 'Leadership', items: ['Technical direction', 'Cross-functional delivery', 'Engineer mentoring'] },
];

export const education: Education[] = [
  {
    school: 'Westcliff University',
    degree: 'M.S. Computer Science, AI & ML concentration',
    location: 'San Francisco, CA',
    date: 'Expected Dec 2026',
    detail: 'Machine learning, NLP, analytics, information security and technology management',
  },
  {
    school: 'SJB Institute of Technology',
    degree: 'B.E. Electrical and Electronics Engineering',
    location: 'Bangalore, India',
    date: 'Jun 2014',
  },
];

export const certifications: string[] = [
  'IBM Certified Application Developer, Cloud Platform V2',
  'CAST Highlight',
  'Star Performer Award, Morae (2021)',
];
