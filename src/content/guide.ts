import { NAV_ITEMS } from './navigation';
import { caseStudies, education, experience, profile, projects, skills } from './profile';
import { experiments, fieldNotes } from './lab';

interface Topic {
  label: string;
  priorityTerms?: string;
  terms: string;
  answer: string;
  target: string;
}

export const questions = [
  'What roles are you open to?',
  'What did you build at Fortinet?',
  'Tell me about your ML projects',
  'How have you led teams?',
];

const topics: Topic[] = [
  {
    label: 'Role interests',
    terms: 'opportunities job jobs hiring availability available open looking positions roles interested',
    answer: profile.contactNote,
    target: 'contact',
  },
  {
    label: 'Location',
    terms: 'location located live based city where are you',
    answer: `I’m based in ${profile.location}.`,
    target: 'contact',
  },
  {
    label: 'Contact',
    terms: 'contact reach email mail connect touch linkedin github hire',
    answer: `You can email me at ${profile.email}. My contact section also has links to LinkedIn and GitHub.`,
    target: 'contact',
  },
  {
    label: 'Engineering leadership',
    terms: 'led lead manager leadership mentoring mentorship mentored management teams manage managed coaching direction',
    answer: 'I led frontend initiatives and mentored engineers at Fortinet, where team velocity rose about 30%. At Wipro I mentored four engineers. I’m interested in both technical leadership and engineering management roles.',
    target: 'experience',
  },
  {
    label: 'Forward-deployed engineering',
    terms: 'fde forward deployed customer facing solutions field customers implementation',
    answer: 'I’m interested in forward-deployed engineering. My closest work includes building interfaces for 25+ Thames Water applications and taking a privacy workflow from design to release with QA and DevOps at Morae.',
    target: 'experience',
  },
  {
    label: 'Full-stack work',
    priorityTerms: 'fullstack full',
    terms: 'fullstack full backend database express mongodb prisma node',
    answer: 'At Morae I built privacy request automation with Angular, Node.js, Express and MongoDB. My Aurél Studio storefront also supports a Prisma-backed REST API and a static catalog.',
    target: 'project-aurel-studio',
  },
  {
    label: 'Frontend engineering',
    terms: 'frontend front end ui ux react angular typescript components interfaces',
    answer: 'I built the FortiSIEM search and SQL interfaces in Angular and migrated core features from AngularJS. For examples you can try, I built CEROP in React and Harvest Lane in Angular.',
    target: 'work',
  },
  {
    label: 'AI and machine learning',
    terms: 'ai ml machine learning nlp deep learning neural networks pytorch tensorflow llm models artificial intelligence',
    answer: 'I shipped the FortiAI streaming interface at Fortinet. At Westcliff I integrated risk-model pipelines for CEROP, evaluated retrieval across 90 LLM responses and trained a PyTorch autoencoder on handwritten digits.',
    target: 'lab',
  },
  {
    label: 'Education',
    terms: 'education university degree westcliff studied study studies masters school coursework college courses graduation graduate',
    answer: education.map(({ degree, school, date }) => `${degree} at ${school} (${date}).`).join(' '),
    target: 'skills',
  },
  {
    label: 'Technical skills',
    terms: 'skills stack tech technical technology technologies programming languages tools frameworks python javascript sql',
    answer: 'I use TypeScript with Angular and React for interfaces, Node.js and MongoDB for full-stack applications, and Python with PyTorch, TensorFlow and scikit-learn for ML experiments. I’ve built visualizations with Highcharts, D3.js and SVG.',
    target: 'skills',
  },
  {
    label: 'Projects',
    terms: 'project projects demos github portfolio personal',
    answer: `You can explore ${projects.map(({ title }) => title).join(', ')}. Each project includes a link to the code.`,
    target: 'projects',
  },
  {
    label: 'Experience',
    terms: 'experience career history years background yourself who introduction resume cv',
    answer: `${profile.summary} I’ve worked at Fortinet, Morae and Wipro.`,
    target: 'experience',
  },
  ...experience.map((role) => ({
    label: role.company,
    terms: role.id,
    priorityTerms: role.id,
    answer: role.id === 'wipro'
      ? 'At Wipro, I built responsive dashboards for Thames Water, led incident investigations and automation for Shell, and designed AWS migrations for GE Transportation.'
      : `I was a ${role.title} at ${role.company} from ${role.start} to ${role.end}. ${role.highlights.slice(0, 2).join(' ')}`,
    target: `role-${role.id}`,
  })),
  ...caseStudies.map((study) => ({
    label: study.title,
    priorityTerms: study.id,
    terms: `${study.org} ${study.title} ${study.stack.join(' ')}`,
    answer: `${study.summary} ${study.outcome}`,
    target: `work-${study.id}`,
  })),
  ...projects.map((project) => ({
    label: project.title,
    priorityTerms: project.id,
    terms: `${project.title} ${project.stack.join(' ')}`,
    answer: project.summary,
    target: `project-${project.id}`,
  })),
  ...experiments.map((experiment) => ({
    label: experiment.title,
    priorityTerms: experiment.keywords,
    terms: experiment.title,
    answer: `${experiment.method} ${experiment.options[0].finding}`,
    target: `experiment-${experiment.id}`,
  })),
  ...fieldNotes.map((note, index) => ({
    label: note.title,
    priorityTerms: note.keywords,
    terms: note.title,
    answer: note.text,
    target: `note-${index}`,
  })),
];

export function normalize(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
}

// Match whole terms only. Never generate an answer from a visitor's input.
export function answerQuestion(question: string): Topic {
  const phrase = normalize(question);
  const words = new Set(phrase.split(' '));
  const ignored = new Set(['you', 'your', 'me', 'my', 'the', 'a', 'are', 'and', 'at', 'to', 'in', 'is', 'about', 'do', 'for', 'of', 'on', 'work', 'what', 'did', 'divya']);
  const exact = topics.find((topic) => normalize(topic.label) === phrase);
  if (exact) return exact;

  let best: Topic | undefined;
  let highest = 0;
  for (const topic of topics) {
    const keys = new Set(normalize(topic.terms).split(' '));
    // A named company or project is more specific than a generic skill.
    const named = topic.priorityTerms && normalize(topic.priorityTerms).split(' ').some((term) => words.has(term));
    let score = named ? 3 : 0;
    for (const word of words) {
      if (!ignored.has(word) && keys.has(word)) score += 1;
    }
    if (score > highest) {
      highest = score;
      best = topic;
    }
  }
  return best ?? {
    label: 'Contact Divya',
    terms: '',
    answer: 'I don’t have that detail in the portfolio. Try a company, a project or a skill, or contact Divya directly.',
    target: 'contact',
  };
}

export const destinations = [
  ...NAV_ITEMS.map(({ id, label }) => ({
    label: id === 'playground' ? 'UI Playground' : label,
    target: id,
    group: 'Section',
    terms: ({
      top: 'desk story introduction',
      work: 'case studies architecture',
      lab: 'coursework experiments machine learning NLP',
      playground: 'behind the scenes code demos animation visualization',
      skills: 'education certifications ' + skills.flatMap(({ items }) => items).join(' '),
      experience: 'career timeline interactive résumé leadership management',
      contact: 'email linkedin github ' + profile.email,
      projects: 'portfolio',
    })[id],
  })),
  ...projects.map(({ id, title, stack }) => ({
    label: title, target: `project-${id}`, group: 'Project', terms: stack.join(' '),
  })),
  ...experiments.map(({ id, title, course, keywords }) => ({
    label: title, target: `experiment-${id}`, group: course, terms: keywords,
  })),
  ...fieldNotes.map(({ title, course, keywords }, index) => ({
    label: title, target: `note-${index}`, group: course, terms: 'coursework ' + keywords,
  })),
  ...caseStudies.map(({ id, org, title, stack }) => ({
    label: `${org} · ${title}`, target: `work-${id}`, group: 'Case study', terms: stack.join(' '),
  })),
  ...experience.map(({ id, company, title }) => ({
    label: company, target: `role-${id}`, group: 'Experience', terms: title,
  })),
  { label: 'Ask Divya', target: 'ask', group: 'Conversation', terms: 'assistant questions chat' },
];
