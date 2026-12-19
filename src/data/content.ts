// All page copy lives here so it can be edited without touching layout code.
// Ported from design/Home.dc.html.

export const UPWORK = 'https://www.upwork.com/freelancers/~017c61ba92b2c4bb37';
export const GITHUB = 'https://github.com/perdhevi';
export const BLOG = 'https://blog.perdhevi.com';
export const SHELF = 'https://shelf.perdhevi.com/'; // hosted web apps and games (separate shelf-web repo)
export const LANDER_STANDALONE = 'https://shelf.perdhevi.com/lander/';
export const EMAIL = 'raditya.perdhevi@gmail.com';
export const LINKEDIN = 'https://www.linkedin.com/in/raditya-perdhevi';
export const LANDED_ITCH = 'https://perdhevi1.itch.io/landed'; // the Unreal remake of Lander
export const STRIKE_APP_STORE = 'https://apps.apple.com/app/strike-shooter/id6736962627';
export const STRIKE_PLAY = 'https://play.google.com/store/apps/details?id=com.perdhevi.shooter1';
export const QUICKCALC_APP_STORE = 'https://apps.apple.com/app/calc-quick/id1558186528';
export const AWS_SAA_CREDLY = 'https://www.credly.com/badges/c7df2fdb-8d35-46cf-8aed-7b2581ac08cf';
export const SITE_URL = 'https://perdhevi.com/'; // canonical URL of the home page

export const settings = {
  available: true,   // "Open to collaboration" tag in the hero
  showRecord: true,  // Track record section
};

export const hero = {
  location: 'Surabaya · Sidoarjo, East Java',
  headline: ['Full-time problem‑solver.', 'Part-time human.'],
  lead: 'Support architect, application developer and database troubleshooter — the person you call when the system is already on fire. JavaScript, C#, Swift and Delphi, learned one production problem at a time.',
  sub: "Now I'm pointing that same habit at AI: writing agents, wiring models into real tools, and shipping the results rather than talking about them. AWS Certified Solutions Architect – Associate, two Google Professional Certificates, and no plans to stop.",
};

export const stats = [
  { value: '34', label: 'Public repositories' },
  { value: '4', label: 'Languages in production — JavaScript, C#, Swift, Delphi' },
  { value: 'AI‑first', label: 'How I work now', accent: true },
];

export const now = [
  { label: 'Building', text: 'Compiling a personal toolkit of AI utilities — small, sharp programs that take the tedious parts of my work off my desk. Rough today, useful tomorrow.' },
  { label: 'Learning', text: 'Agent architecture end to end: how models plan, where they break, and what it actually takes to trust one with a real task. I learn by wiring it up myself.' },
  { label: 'Open to', text: 'Collaboration with people who want to put AI to work on something concrete — freelance builds, prototypes, or a team that likes shipping.' },
];

export interface ShelfLink { href: string; label: string; external?: boolean }
export interface ShelfItem { kicker: string; title: string; body: string; links: ShelfLink[]; highlight?: boolean; badge?: string }

export const shelf: ShelfItem[] = [
  {
    kicker: 'Shipped · itch.io',
    title: 'Landed',
    body: 'A short, small game published on itch.io — playable in a few minutes, built and released start to finish.',
    links: [
      { href: LANDED_ITCH, label: 'Play on itch.io →', external: true },
      { href: LANDER_STANDALONE, label: '2022 web original →', external: true },
    ],
  },
  {
    kicker: 'Shipped · iOS & Android',
    title: 'Strike Shooter',
    body: 'An arcade space shooter built in Unity and C#, published solo on both stores — performance, progression, packaging and release, not just gameplay code.',
    links: [
      { href: STRIKE_APP_STORE, label: 'App Store →', external: true },
      { href: STRIKE_PLAY, label: 'Google Play →', external: true },
    ],
  },
  {
    kicker: 'Shipped · iOS',
    title: 'QuickCalc',
    body: 'A quick-fire math game for iPhone, built in SwiftUI rather than UIKit — written to learn how the declarative framework really behaves once it ships.',
    links: [
      { href: QUICKCALC_APP_STORE, label: 'App Store →', external: true },
    ],
  },
  {
    kicker: 'Certified · Data',
    title: 'Data analytics, twice over',
    body: 'Fifteen Google courses across two Professional Certificates — SQL, R, statistics, regression and machine learning, finished with capstone case studies.',
    links: [{ href: '#credentials', label: 'See credentials ↓' }],
  },
  {
    kicker: 'Certified · Cloud',
    title: 'AWS Solutions Architect',
    body: 'AWS Certified Solutions Architect – Associate (SAA-C03): designing, securing and running cloud infrastructure — VPC networking, load balancers, EC2, DNS and TLS, built as code with Terraform and CloudFormation.',
    links: [
      { href: AWS_SAA_CREDLY, label: 'Verify on Credly →', external: true },
    ],
  },
  {
    kicker: 'Open source',
    title: '34 repositories',
    body: 'Experiments, utilities and half-finished ideas, kept in the open. The commit history is the honest version of my CV.',
    links: [{ href: GITHUB, label: 'github.com/perdhevi →', external: true }],
  },
  {
    kicker: 'In progress',
    title: 'AI toolkit',
    body: "The current obsession: a set of AI tools I'm assembling for my own workflow. Shipping them one at a time — this slot gets a name soon.",
    links: [],
    badge: 'Wet paint',
    highlight: true,
  },
];

export const record = [
  { when: 'Next', title: 'Choosing the next team', text: 'Open to a full-time or contract role where AI gets put to work on real systems. Picking for fit, not speed.' },
  { when: 'Recent', title: 'Level 2 Support Architect — Versata', text: 'Diagnosed and fixed enterprise applications in production, where the answer was never in the documentation.' },
  { when: 'Craft', title: 'Application developer & database administrator', text: 'JavaScript, C#, Swift and Object Pascal (Delphi) — helping teams get more out of the software they already run.' },
  { when: 'Own time', title: 'Games, tools and open source', text: 'Two solo-published mobile games, Landed on itch.io, and thirty-four public repositories — my standing apprenticeship.' },
  { when: 'Education', title: 'Sekolah Tinggi Teknik Surabaya', text: 'Where the formal part ended and the self-taught part took over.' },
];

export interface Credential {
  when: string; title: string; text?: string;
  href?: string; cta?: string;                // one verification link, at the end of the row
  links?: { href: string; label: string }[];  // or several credentials sharing a row, each with its own link
  expired?: string;   // e.g. 'May 2026'; shown as expired and left out of the SEO description
  aws?: boolean;      // an AWS Certification (named in the SEO description while active)
}

// From the résumé (Dec 2026), with the verification links embedded in that PDF, plus the
// Credly and DeepLearning.AI profiles below. Strongest first, not strictly by date.
export const credentials: Credential[] = [
  { when: 'Nov 2026', title: 'AWS Certified Solutions Architect – Associate', aws: true, text: 'SAA-C03 — designing resilient, secure and cost-aware architectures on AWS: VPC networking, load balancing, compute, storage and DNS.', href: AWS_SAA_CREDLY, cta: 'Verify →' },
  { when: 'Nov 2026', title: 'Generative AI for Software Development', text: 'DeepLearning.AI Professional Certificate, three courses — introduction to generative AI for software development, team software engineering with AI, and AI-powered software and system design.', href: 'https://www.deeplearning.ai/certificates/9c7c3853-6703-4a74-9fa5-0449e0a31ff9', cta: 'Verify →' },
  { when: 'Dec 2026', title: 'Evaluating and Improving Agentic Applications', text: 'DeepLearning.AI.', href: 'https://www.deeplearning.ai/certificates/a93cd180-6dcd-48ae-b2fd-7658c4b1021c', cta: 'Verify →' },
  { when: 'Nov 2026', title: 'Agentic AI', text: 'DeepLearning.AI.', href: 'https://www.deeplearning.ai/certificates/ac03c4c8-a89b-4678-a950-59fdd457fe57', cta: 'Verify →' },
  { when: 'Aug 2025', title: 'Retrieval Augmented Generation (RAG)', text: 'DeepLearning.AI, on Coursera.', href: 'https://www.coursera.org/account/accomplishments/verify/9PMNHOY8FN0I', cta: 'Verify →' },
  {
    when: '2025–2026', title: 'Google Cloud AI badges', text: 'Hands-on labs, each verifiable on Credly.',
    links: [
      { href: 'https://www.credly.com/badges/1f05c935-7e5a-4a28-affb-97e6dbe53690', label: 'Use Machine Learning APIs on Google Cloud' },
      { href: 'https://www.credly.com/badges/295f65bc-20d2-4da2-8184-ea15f162ebd9', label: 'Build Real World AI Applications with Gemini and Imagen' },
      // Credly calls this one "CTS Jan 26 Badge".
      { href: 'https://www.credly.com/badges/44989a47-4ba5-493e-ab44-14d6cf11a01d', label: 'Cloud Technical Series: Gemini AI Labs' },
    ],
  },
  { when: 'Feb 2025', title: 'Google Advanced Data Analytics', text: 'Professional Certificate, seven courses — statistics, regression and classical machine learning: the foundations under applied AI.', href: 'https://coursera.org/verify/professional-cert/BEEU40271UAF', cta: 'Verify →' },
  { when: 'Jul 2024', title: 'Google Data Analytics', text: 'Professional Certificate, eight courses — SQL, R, Tableau and spreadsheets, end to end from dirty data to decision.', href: 'https://coursera.org/verify/professional-cert/A6JLAUKC8VTC', cta: 'Verify →' },
  { when: 'May 2023', title: 'AWS Certified Developer – Associate', aws: true, expired: 'May 2026', href: 'https://www.credly.com/badges/ce051d57-f961-4660-b927-46df88366d41', cta: 'Verify →' },
  { when: '2021', title: 'Essentials of Linux System Administration', text: 'Linux Foundation, LFS201.', href: 'https://www.credly.com/badges/fc2d8725-4e7f-43d3-8016-070045faaf7c', cta: 'Verify →' },
  { when: '2021', title: 'Linux Networking and Administration', text: 'Linux Foundation, LFS211.', href: 'https://www.credly.com/badges/7970492b-c8f0-4458-9080-1f3f9ca04dd6', cta: 'Verify →' },
  { when: '2020', title: 'Cloud Developer', text: 'Udacity.', href: 'https://www.udacity.com/certificate/e/3d1a3ce2-1c45-11ea-9e4f-4f44883ac4e1', cta: 'Verify →' },
  { when: 'Udacity', title: 'AWS Machine Learning Foundations', text: "The groundwork under everything I'm building with AI now.", href: 'https://www.udacity.com/certificate/GE6S5FDJ', cta: 'Verify →' },
];

// "Full list" links at the end of the Certifications section.
export const credentialProfiles = [
  { href: 'https://www.credly.com/users/raditya-perdhevi/badges', label: 'All badges on Credly' },
  { href: 'https://www.deeplearning.ai/u/01JFSCYNHGPA2W5R1JHRZ35CJV', label: 'DeepLearning.AI profile' },
];

// Top menu: jumps to the sections of the home page, then the external Shelf site.
export const nav = [
  { href: '#projects', label: 'AI projects' },
  { href: '#apps', label: 'Apps' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#writing', label: 'Writing' },
  { href: '#contact', label: 'Contact' },
  { href: SHELF, label: 'Shelf' },
];

export const socials = [
  { href: LINKEDIN, label: 'LinkedIn' },
  { href: GITHUB, label: 'GitHub' },
  { href: 'https://x.com/perdhevi', label: 'X' },
  { href: BLOG, label: 'Blog' },
  { href: UPWORK, label: 'Upwork' },
  { href: SHELF, label: 'Shelf' },
  { href: `mailto:${EMAIL}`, label: 'Email' },
];

// ---------------------------------------------------------------------------
// Portfolio page (the recruiter-facing home page).
//
// Everything below reuses the copy above. Any string that starts with "TODO" is a
// placeholder for copy that doesn't exist yet: the page shows it as a visible,
// dashed "TODO" marker so it can't ship by accident. `npm run todos` lists them.
// ---------------------------------------------------------------------------

export const isTodo = (value: string | undefined): boolean => !value || value.startsWith('TODO');

// Profile, proof strip, projects, experience and skills below come from the résumé
// (Raditya_Perdhevi_Resume-20261203.pdf) unless a comment says otherwise.
export const profile = {
  name: 'Raditya Perdhevi',
  headline: 'Software engineer · Applied AI — agents, RAG, MCP, AWS',
  summary: 'Software engineer working in applied AI: I build open-source LLM agents and MCP servers, backed by production root-cause work since 2010.',
  location: 'Surabaya, Indonesia',
  remote: 'Remote (UTC+7) · English, Indonesian',
  // public/resume.pdf: Raditya_Perdhevi_Resume-20261203.pdf with the phone number removed.
  // When the résumé changes, export a new PDF without the phone number and replace this file.
  resume: '/resume.pdf',
  email: EMAIL,
  github: GITHUB,
  linkedin: LINKEDIN,
};

export interface ProofItem { value: string; label: string; href?: string }

const awsCerts = credentials.filter((c) => c.aws && !c.expired);

export const proof: ProofItem[] = [
  { value: '15+', label: 'Years of experience in production support and software' },
  {
    value: '5+',
    label: 'Cloud, AI and data certifications · AWS Solutions Architect, DeepLearning.AI, Google',
    href: '#certifications',
  },
  { value: '$100K+', label: 'Earned on Upwork · 16 contracts · 9,100+ billed hours', href: UPWORK },
];

export type ProjectLinkKind = 'Repo' | 'Demo' | 'Article' | 'Video';
export interface ProjectLink { kind: ProjectLinkKind; href: string; label?: string }
export interface ProjectMedia {
  src: string; alt: string; width: number; height: number;
  fit?: 'cover' | 'contain'; // 'contain' shows the whole image (e.g. phone screenshots); default 'cover'
}
export interface Project {
  title: string;
  kicker: string;
  outcome: string;   // one line
  stack: string[];
  links: ProjectLink[];
  media?: ProjectMedia; // GIF or screenshot; leave out to show the placeholder slot
}

// Open-source AI work: code-first, shown without a media slot.
export const aiProjects: Project[] = [
  {
    title: 'permission-aware-mcp',
    kicker: 'Open source · MCP server',
    outcome: 'MCP server for permission-aware retrieval: verifies caller identity with JWT and enforces tenant isolation and document access before vector ranking, with an audit log of every retrieval decision.',
    stack: ['Go', 'MCP', 'PostgreSQL', 'pgvector', 'JWT'],
    links: [
      { kind: 'Repo', href: 'https://github.com/perdhevi/permission-aware-mcp', label: 'GitHub' },
      { kind: 'Article', href: 'https://x.com/perdhevi/status/2114276550040596691', label: 'Design write-up' },
    ],
  },
  {
    title: 'Support Harness → harness-loop-graph',
    kicker: 'Open source · Agent loop',
    outcome: 'Multi-stage local LLM agent loop that works technical support tickets, designed around common ReAct-loop failure modes. Now being rebuilt from scratch with MCP tools, as a step-by-step series.',
    stack: ['Python', 'Ollama', 'MCP'],
    links: [
      { kind: 'Repo', href: 'https://github.com/perdhevi/support-harness', label: 'support-harness' },
      { kind: 'Repo', href: 'https://github.com/perdhevi/harness-loop-graph', label: 'harness-loop-graph' },
    ],
  },
  {
    title: 'obsidian-mcp',
    kicker: 'Open source · MCP server',
    outcome: 'Local MCP server to search and read an Obsidian vault: semantic search with local embeddings, file-watch re-indexing, and one shared index served over Streamable HTTP to multiple clients.',
    stack: ['Node.js', 'MCP', 'Ollama', 'LanceDB'],
    links: [{ kind: 'Repo', href: 'https://github.com/perdhevi/obsidian-mcp', label: 'GitHub' }],
  },
  {
    title: 'Self-hosted FAQ chat widget',
    kicker: 'Shipped · on this site',
    outcome: 'The chat widget in the corner of this page: answers from a fixed FAQ with local MiniLM embeddings, on my own VPS, with no paid API.',
    stack: ['all-MiniLM', 'Embeddings', 'VPS'],
    links: [
      // Article from the blog feed (Dec 2026).
      { kind: 'Article', href: 'https://blog.perdhevi.com/index.php/2026/12/02/faq-bot-no-llm-fuzzy-minilm/', label: 'Article' },
    ],
  },
];

// Published apps and interactive work, shown with screenshots.
export const projects: Project[] = [
  {
    title: 'Strike Shooter',
    kicker: 'Shipped · iOS & Android',
    outcome: 'An arcade space shooter built in Unity and C#, published solo on both stores.',
    stack: ['Unity', 'C#', 'iOS', 'Android'],
    links: [
      { kind: 'Demo', href: STRIKE_APP_STORE, label: 'App Store' },
      { kind: 'Demo', href: STRIKE_PLAY, label: 'Google Play' },
    ],
    // iPhone screenshots from the App Store listing (title screen, gameplay, level select).
    media: { src: '/media/strike-shooter.webp', alt: 'Strike Shooter on iPhone: the title screen, a ship firing at an asteroid and an alien, and the level-select grid', width: 1200, height: 750 },
  },
  {
    title: 'QuickCalc',
    kicker: 'Shipped · iOS',
    outcome: 'A quick-fire math game for iPhone, built in SwiftUI rather than UIKit.',
    stack: ['Swift', 'SwiftUI', 'iOS'],
    links: [{ kind: 'Demo', href: QUICKCALC_APP_STORE, label: 'App Store' }],
    // Screenshot from the original 2022 landing page.
    media: { src: '/media/quickcalc.webp', alt: 'QuickCalc on iPhone: the start screen and a "3 × 2 =" question with a number pad', width: 600, height: 533, fit: 'contain' },
  },
  {
    title: 'Landed',
    kicker: 'Web game · 2022',
    outcome: 'A browser game about a stranded astronaut, built by hand in Three.js while learning it, then remade in Unreal Engine.',
    stack: ['Three.js', 'TypeScript', 'WebGL'],
    links: [
      { kind: 'Demo', href: LANDER_STANDALONE, label: 'Play on the shelf' },
      { kind: 'Demo', href: LANDED_ITCH, label: 'Unreal remake' },
      { kind: 'Repo', href: 'https://github.com/perdhevi/shelf-web/tree/main/apps/lander', label: 'Source' },
    ],
    // Landing scene from the shelf thumbnail (shelf-web public/thumbs/lander.jpg), cropped to 16:10.
    media: { src: '/media/landed.webp', alt: 'Landed: a low-poly astronaut lander on an orange alien plain between tall rocks, under the title "Landed by Raditya Perdhevi"', width: 1024, height: 640 },
  },
  {
    title: 'From one neuron to attention',
    kicker: 'Interactive · AI explainer',
    outcome: 'Six stages from a single neuron to next-token sampling, with live sliders and real arithmetic.',
    stack: ['JavaScript', 'SVG', 'No libraries'], // from the page's own source
    links: [{ kind: 'Demo', href: `${SHELF}neurons-to-attention/`, label: 'Open on the shelf' }],
    // Stage 1 of the explainer (it now lives in the shelf-web repo).
    media: { src: '/media/neurons-to-attention.webp', alt: 'Stage 1 of the explainer: a neuron diagram with three weighted inputs, a ReLU activation plot, and sliders for inputs, weights and bias', width: 1200, height: 750 },
  },
];

// The shelf: web apps and games hosted separately (shelf-web repo), including Landed and
// the neuron explainer above.
export const shelfLink = {
  href: SHELF,
  label: 'More on shelf.perdhevi.com',
  text: 'Landed, the neuron explainer and other small apps all run in the browser on the shelf.',
};

export interface ExperienceItem { when: string; title: string; org?: string; text?: string; points?: string[] }

export const experience: ExperienceItem[] = [
  { when: 'Next', title: 'Choosing the next team', text: record[0].text },
  {
    when: 'Nov 2010 – Sep 2026',
    title: 'Level 2 Support Architect',
    org: 'Trilogy · contract via Upwork, later Crossover · Remote',
    points: [
      "Traced production issues through product source code, logs and databases to root cause for two enterprise products: primary subject-matter expert for IgniteTech's Everest ERP and backup SME for Prologic.",
      'Built and operated the CS AI Portal, a production customer download portal in Python / Flask, containerized and deployed on AWS ECS.',
      'Debugged and maintained AWS Lambda functions supporting an MCP integration.',
      'Migrated the support platform from Zendesk to Kayako: rebuilt macros, triggers, views and SLA rules, tested before cutover, and onboarded new team members.',
      'Evaluated and administered an enterprise LLM platform (access roles, usage limits, API key monitoring).',
      'Worked asynchronously with US customers and teammates across time zones, handling around 15 case updates a day.',
    ],
  },
  {
    when: 'Jan 2007 – Feb 2011',
    title: 'EDP Supervisor',
    org: 'PT. United Waru Biscuit Manufactory · Sidoarjo',
    text: 'Led the IT team, developed in-house business tools, and managed Linux servers supporting a FoxPro application.',
  },
  {
    when: 'Aug 2005 – Dec 2006',
    title: 'IT Engineer',
    org: 'PT. Golf Tamandayu',
    text: 'Supported company IT infrastructure and users.',
  },
  {
    when: '1998 – 2004',
    title: "Bachelor's degree (S1) in Information Technology",
    org: 'Sekolah Tinggi Teknik Surabaya',
  },
];

export const skills: { group: string; items: string }[] = [
  { group: 'AI and agents', items: 'LLM agent loops, Claude Code, spec-first workflow with verification loops, LangGraph, MCP servers (stdio, SSE, Streamable HTTP), RAG (hybrid BM25 + vector), Ollama, Anthropic and OpenAI APIs' },
  { group: 'Languages', items: 'Python, JavaScript / Node.js, C# / .NET, C++, Java, Swift, Delphi' },
  { group: 'Backend and integration', items: 'REST APIs, Flask, FastAPI, JWT auth, audit logging' },
  { group: 'Cloud and tooling', items: 'AWS Lambda, ECS, SAM, SSM Parameter Store, Docker, Linux, JIRA, OpsGenie' },
  { group: 'Data', items: 'SQL Server, pgvector, LanceDB' },
  { group: 'Business platforms', items: 'Everest ERP, Zendesk, Kayako' },
  { group: 'Practices', items: 'Root-cause analysis, system design, software architecture, technical documentation' },
];

export const sections = {
  aiProjectsLead: 'LLM agents and MCP servers I build in the open, each written up step by step.',
  projectsLead: 'Things I built to understand something, each built and released solo.',
  experienceLead: 'Production support for enterprise software, working remotely since 2010, after in-house IT roles from 2005.',
  certificationsLead: 'Coursework I took on purpose, not for the badge — though the badges are verifiable.',
  writingLead: "Notes from whatever I'm figuring out at the moment, published on my blog.",
  contactTitle: "If you have a problem worth solving, I'd like to hear about it.",
};

// <title>, meta description and social-card text, built from the copy above.
export const seo = {
  title: isTodo(profile.headline) ? `${profile.name} — Portfolio` : `${profile.name} — ${profile.headline}`,
  description: `${profile.summary} ${awsCerts.map((c) => c.title).join(', ')}. Based in ${profile.location}, working remotely.`,
  image: '/og-image.png', // 1200×630, generated by `npm run og`
  imageAlt: `${profile.name} — portfolio`,
  twitter: '@perdhevi',
};
