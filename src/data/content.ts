export const RESUME_VIEW =
  "https://drive.google.com/file/d/1_q776nnX0oaev5ho4avYoI3B3yPc5SxW/view?usp=sharing";
export const RESUME_DOWNLOAD =
  "https://drive.google.com/uc?export=download&id=1_q776nnX0oaev5ho4avYoI3B3yPc5SxW";
export const GITHUB = "https://github.com/sanketpatilm5";
export const LINKEDIN = "https://www.linkedin.com/in/sanket-patil-a7810a337/";
export const X_URL = "https://x.com/sanketpatilm5";
export const EMAIL = "mailto:sanketpatil.m5@gmail.com";

export const socials = [
  { label: "GitHub", href: GITHUB },
  { label: "LinkedIn", href: LINKEDIN },
  { label: "X", href: X_URL },
] as const;

export const experience = {
  index: "01",
  company: "Solnce Energy",
  role: "Full Stack + AI Engineer Intern",
  date: "Feb 2026 – Present",
  tags: ["React", "Next.js", "Node.js", "FastAPI", "TypeScript", "MySQL"],
  highlight:
    "Built key parts of Solnce Dynamic Admin — 530+ APIs, 3D solar designer with automated SLD, and SEO/GEO agent.",
  points: [
    "Built the 3D Solar Designer: map capture, panel layout up to 5,000 panels, and automated SLD + electrical diagrams — 70% less manual CAD.",
    "Developed the SEO/GEO/ASO agent (FastAPI + LangGraph + Qdrant) with crawl, gap analysis, drafts, and human review in admin.",
    "Shipped across a CRM with 530+ REST endpoints and 65+ route modules, improving lead-to-project efficiency by 20%.",
    "Built JWT-secured mobile APIs for 500+ users — tracking, payments, documents — 25% faster average responses.",
  ],
};

export const projects = [
  {
    meta: ["Internship", "2026"],
    chapter: "01",
    story: "From blank map to wired plant — design that draws itself.",
    title: "3D Solar Designer + Automated SLD",
    blurb:
      "Design workspace inside Solnce admin — site on map, 3D panels, then layout → SLD → electrical diagram. Rules-driven single-line drawings for rooftop and ground-mount plants.",
    tags: ["Next.js", "Three.js", "FastAPI", "MySQL"],
    org: "Solnce Energy · Full-stack",
  },
  {
    meta: ["Internship", "2026"],
    chapter: "02",
    story: "An agent that researches, drafts, then waits for a human yes.",
    title: "SEO / GEO / ASO Agent",
    blurb:
      "Stateful agent that crawls, audits, scores content gaps, and drafts landing pages and blogs — with a human approve/reject queue. Nothing auto-publishes.",
    tags: ["Python", "LangGraph", "Qdrant", "Playwright"],
    org: "Solnce Energy · AI engineer",
  },
  {
    meta: ["Personal", "ML"],
    chapter: "03",
    story: "Teaching a network to read the sky before the panels do.",
    title: "Solar Power Forecasting · Bi-LSTM",
    blurb:
      "Bi-Directional LSTM for solar output from irradiance and weather — 94% validation accuracy, 40% faster training with Early Stopping and Adam.",
    tags: ["Python", "TensorFlow", "Keras"],
    org: "Independent · Deep learning",
  },
  {
    meta: ["Personal", "Full-stack"],
    chapter: "04",
    story: "Proof over promises — a photo closes the loop.",
    title: "Agentic To-Do with Proof Verification",
    blurb:
      "Gemini verifies task completion from photo proof. FastAPI + S3 backend, confidence threshold, and a capped retry state machine.",
    tags: ["FastAPI", "Gemini", "AWS S3"],
    org: "Independent · Agentic AI",
  },
];

export const skills = [
  {
    title: "Languages",
    body: "C, C++, Python, JavaScript, TypeScript, HTML, CSS, SQL",
  },
  {
    title: "Frameworks",
    body: "React, Next.js, Node.js, Express, FastAPI, Tailwind, TensorFlow",
  },
  {
    title: "Data & AI",
    body: "PostgreSQL, MongoDB, MySQL, LangChain, LangGraph, Agentic AI",
  },
  {
    title: "Tools",
    body: "Git, Docker, CI/CD, GitHub Actions, JWT, REST API design",
  },
];

export const certificates = [
  {
    org: "100xDevs",
    title: "AI and ML Bootcamp 1.0",
    meta: "26 Oct 2026 · 60 hours",
    href: "https://100xdevs.com/share-certificate/cmvp9m1s000h18i0o7j57ifl0",
  },
  {
    org: "100xDevs",
    title: "Web Dev + DevOps Bootcamp 1.0",
    meta: "26 Oct 2026 · 80 hours",
    href: "https://100xdevs.com/share-certificate/cmvp9rxn100h82d0oh2coxmml",
  },
];

export const aboutIntro =
  "I’m Sanket — an applied AI engineer and full-stack builder shipping agentic pipelines, retrieval systems, and human-in-the-loop workflows into products people use. From CRM platforms to 3D solar tools, I care about clear product thinking, solid APIs, and interfaces that ship.";

export const contactServices = [
  "Full-stack Development",
  "AI / Agentic Systems",
  "Product Engineering",
  "Internships & Collaborations",
  "Something else",
] as const;

export const dockItems = [
  { to: "/#top", label: "Home", icon: "home", section: "top" },
  { to: "/#experience", label: "Experience", icon: "briefcase", section: "experience" },
  { to: "/#projects", label: "Projects", icon: "works", section: "projects" },
  { to: "/#skills", label: "Skills", icon: "code", section: "skills" },
  { to: "/#certificates", label: "Certificates", icon: "award", section: "certificates" },
  { to: "/contact", label: "Contact", icon: "mail", section: null },
] as const;
