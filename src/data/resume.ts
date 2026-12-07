// Single source of truth for the Home page, the Resume page and resume.pdf.
// The four skill groups each have a colour (see --c-* tokens in global.css).

export type Group = 'lang' | 'fw' | 'data' | 'ops';

export const groups: Record<Group, string> = {
  lang: 'Languages',
  fw: 'Frameworks',
  data: 'Data & messaging',
  ops: 'Cloud & DevOps',
};

export const title = 'Senior Software Engineer | Java, Spring, Distributed Systems';
export const location = 'Mumbai, India';

export const summary =
  'Backend engineer with 10+ years of experience building Java and Spring systems. Specialises in event-driven platforms, where long-running work is split into small independent processes that run reliably at scale. At ISS Stoxx, contributed to the pipeline framework behind two internal products used by teams across four countries.';

export const skills: { group: Group; items: string[] }[] = [
  { group: 'lang', items: ['Java', 'Python (scripting)', 'Node.js', 'TypeScript', 'JavaScript'] },
  { group: 'fw', items: ['Spring', 'Spring Boot', 'ReactJS', 'Django'] },
  { group: 'data', items: ['Apache Kafka', 'Redis', 'MongoDB', 'SQL', 'MinIO'] },
  { group: 'ops', items: ['Docker', 'Kubernetes', 'Jenkins', 'GitLab CI', 'Airflow', 'Linux', 'Bash', 'Git'] },
];

export const proofPoints = [
  { value: '10+ yrs', label: 'building Java and Spring backends', group: 'lang' as Group },
  { value: '30M+ files', label: 'stored, indexed and converted by CMAS in its first year', group: 'data' as Group },
  {
    value: '3,000 pages',
    label: 'in one document, translated with the original layout and context preserved',
    group: 'fw' as Group,
  },
  { value: 'Design → delivery', label: 'backend for Miko 2, an AI-driven educational robot', group: 'ops' as Group },
];

// `short` is the one-liner shown on the Home page; defaults to the first sentence of `text`.
export type Bullet = { lead?: string; text: string; short?: string };
export type Job = {
  role: string;
  company: string;
  place: string;
  start: string;
  end: string;
  group: Group; // timeline dot colour
  tech?: { name: string; group: Group }[]; // only tech named in the resume
  bullets: Bullet[];
};

export const experience: Job[] = [
  {
    role: 'Software Engineer',
    company: 'ISS Stoxx',
    place: 'Mumbai, India',
    start: 'April 2021',
    end: 'Present',
    group: 'data',
    tech: [
      { name: 'Java', group: 'lang' },
      { name: 'Python', group: 'lang' },
      { name: 'Kafka', group: 'data' },
      { name: 'Redis Streams', group: 'data' },
      { name: 'Kubernetes', group: 'ops' },
      { name: 'Airflow', group: 'ops' },
    ],
    bullets: [
      {
        lead: 'Task pipeline framework',
        text: 'Contributed to the design and build of a general-purpose framework for long-running tasks that need several processing steps or produce several outputs, built on Kafka, Redis Streams and Kubernetes. Each step is a small Java or Python process that listens to a Redis stream, does one job, and forwards the result to the next step. Every request is tracked by batch ID and unacknowledged messages are retried automatically, so no work is lost. It became the base for the two products below.',
      },
      {
        lead: 'Document translation tool (TTK)',
        short: 'Translates documents of up to 3,000 pages for teams in four countries. Pages are split, translated and layered over the original, so layout and context survive.',
        text: 'Translates files of up to 3,000 pages for ISS teams in Manila, UK, US and Canada. Replaced direct Google Translate output, which broke on large PDFs, lost context between sentences, and shrank text until it was unreadable. Pages are split, translated, and the translated text is layered over the original so it keeps its position and context. Handles multi-column layouts common in company filings.',
      },
      {
        lead: 'File storage and conversion (CMAS)',
        short: 'Stores files, indexes their text and converts them to PDF. Over 30 million files in its first year.',
        text: 'Built on the same framework. Stores files, indexes their text, and converts them to PDF. Processed over 30 million files in its first year.',
      },
      {
        lead: 'Scheduling',
        text: 'Moved legacy cron jobs to Apache Airflow with workers spread across multiple servers, improving fault tolerance and monitoring.',
      },
      {
        lead: 'Deployment and monitoring',
        text: 'Built a tool that packages a project and its dependencies into a ready-to-deploy executable. Added health checks and Redis heartbeats for services and processes on Kubernetes.',
      },
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Miko',
    place: 'Mumbai, India',
    start: 'April 2018',
    end: 'April 2021',
    group: 'fw',
    bullets: [
      { text: 'Built the backend for Miko 2, an AI-driven personal educational robot, from design through delivery.' },
      { text: 'Designed the Skill, Intent and Fulfillment architecture as stateless microservices, with custom SDKs for shared concerns.' },
      { text: 'Built an automated intent fulfillment framework that handles repetitive work so developers can focus on business logic.' },
    ],
  },
  {
    role: 'Software Engineer',
    company: 'Creative Virtual',
    place: 'Mumbai, India',
    start: 'December 2015',
    end: 'April 2018',
    group: 'lang',
    bullets: [
      { text: 'Built middleware connecting decoupled services, and integration frameworks between Rajasthan DOIT and Creative Virtual platforms.' },
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Engineering, Computer Science',
    school: 'Terna Engineering College, Mumbai',
    start: 'June 2011',
    end: 'June 2015',
  },
];
