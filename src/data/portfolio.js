/**
 * Portfolio content — single source of truth.
 */
export const LINKEDIN_URL = "https://www.linkedin.com/in/aryansamani";

export const PROFILE = {
  name: "Aryan Samani",
  shortName: "ARYAN SAMANI",
  monogram: "AS",
  role: "AI Builder & Software Developer",
  location: "Ahmedabad, India",
  status: "AHMEDABAD, INDIA • OPEN TO BUILD",
  tagline: "I build systems that sense, think & ship.",
  email: "aryansamani4046@gmail.com",
  resumeUrl: "/Aryan_Samani_Resume.pdf",
  portraitUrl: "/aryan-portrait.jpg",
  hasPortrait: true,
  githubUrl: "https://github.com/aryan4046",
  instagramUrl: "https://www.instagram.com/aryan_ptl_03",
  linkedinUrl: LINKEDIN_URL,
};

export const NAV_LINKS = [
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
];

export const HERO_TAGS = [
  { label: "Python", phase: "sense", delayClass: "float-pill-delay-0" },
  { label: "React", phase: "ship", delayClass: "float-pill-delay-1" },
  { label: "AI/ML", phase: "think", delayClass: "float-pill-delay-2" },
  { label: "GCP", phase: "ship", delayClass: "float-pill-delay-3" },
  { label: "IoT", phase: "sense", delayClass: "float-pill-delay-4" },
];

export const SIGNAL_PHASES = [
  {
    id: "sense",
    index: "01",
    label: "Sense",
    domain: "IoT",
    summary: "Real-world signals captured through hardware, sensors, and edge devices.",
  },
  {
    id: "think",
    index: "02",
    label: "Think",
    domain: "AI / ML",
    summary: "Models and data pipelines that turn raw inputs into structured decisions.",
  },
  {
    id: "ship",
    index: "03",
    label: "Ship",
    domain: "Full-Stack + Cloud",
    summary: "Fast interfaces, resilient APIs, and cloud deployments built for real users.",
  },
];

export const PROOF_STRIP = [
  "B.Tech IT, Silver Oak University",
  "Google Student Ambassador",
  "AI / Cloud / IoT",
];

export const PROJECT_FILTERS = [
  { id: "all", label: "All" },
  { id: "sense", label: "01 Sense" },
  { id: "think", label: "02 Think" },
  { id: "ship", label: "03 Ship" },
];

export const PROJECTS = [
  {
    id: "mactend",
    number: "01",
    title: "MACTend",
    category: "sense",
    categoryLabel: "01 Sense",
    pinnedLabel: "Pinned on GitHub",
    badge: "91.85% accuracy",
    description:
      "Smart IoT Based Attendance System. Showcased at Aavishkar 2.0 Project Fair, Silver Oak University, 2026.",
    tags: ["Raspberry Pi 4", "Flask", "React", "TypeScript", "MongoDB", "Docker"],
    githubUrl: "https://github.com/aryan4046/MACtend.",
    liveUrl: null,
  },
  {
    id: "ai-triage",
    number: "02",
    title: "AI Triage Agent",
    category: "think",
    categoryLabel: "02 Think",
    pinnedLabel: "Pinned on GitHub",
    badge: null,
    description:
      "Health guidance web application that analyzes symptoms and recommends self-care, doctor consultation, or emergency alerts. Dec 2025 — April 2026.",
    tags: ["Python", "HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/aryan4046/AI-Triage-System",
    liveUrl: null,
  },
  {
    id: "geovision",
    number: "03",
    title: "Geovision",
    category: "think",
    categoryLabel: "02 Think",
    pinnedLabel: "Pinned on GitHub",
    badge: null,
    description:
      "GeoSpatial Site Readiness Analyzer built at Tic Tech Toe '26 Hackathon, IEEE Student Branch, DA-IICT, 2026. Evaluates locations for stores, warehouses and EV charging stations using population density, road connectivity, competition and environmental factors, with site scoring, hotspot detection using clustering, and interactive map visualisation.",
    tags: ["TypeScript", "AI", "Geospatial Analytics"],
    githubUrl: "https://github.com/aryan4046/Geovision",
    liveUrl: null,
  },
  {
    id: "projexly",
    number: "04",
    title: "Projexly",
    category: "ship",
    categoryLabel: "03 Ship",
    pinnedLabel: "Pinned on GitHub",
    badge: null,
    description:
      "Full-stack freelance marketplace connecting students and freelancers, with role-based dashboards, project posting, proposals and bidding. Jan 2026 — Present.",
    tags: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
      "JWT",
    ],
    githubUrl: "https://github.com/aryan4046/Projexly",
    liveUrl: "https://projexly-frontend.onrender.com",
  },
  {
    id: "smartcard-ai-ocr",
    number: "05",
    title: "SmartCard AI OCR",
    category: "think",
    categoryLabel: "02 Think",
    pinnedLabel: "Pinned on GitHub",
    badge: null,
    description:
      "AI-powered visiting card scanner that extracts contact details using OCR and AI, supports English, Gujarati and Hindi, and automatically manages contacts with master Excel synchronization.",
    tags: ["Python", "AI", "OCR"],
    githubUrl: "https://github.com/aryan4046/SmartCard-AI-OCR-",
    liveUrl: null,
  },
];

export const STATEMENT = {
  eyebrow: "SIGNAL PHILOSOPHY",
  text: "BUILT WITH SIGNALS. SHIPPED FOR REAL.",
};

export const SKILLS_GROUPS = [
  {
    id: "sense",
    index: "01",
    title: "Sense",
    subtitle: "IoT, Edge & Core Languages",
    accent: "teal",
    skills: ["IoT", "Raspberry Pi", "Python", "Java", "SQL"],
  },
  {
    id: "think",
    index: "02",
    title: "Think",
    subtitle: "AI/ML, Backend Logic & Concepts",
    accent: "accent",
    skills: [
      "AI/ML",
      "Flask",
      "REST API",
      "JWT Authentication",
      "OOP",
      "SDLC",
      "Agile Methodology",
    ],
  },
  {
    id: "ship",
    index: "03",
    title: "Ship",
    subtitle: "Frontend, Data, Cloud & Tools",
    accent: "cream",
    skills: [
      "React.js",
      "JavaScript",
      "TypeScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "AWS",
      "Google Cloud Platform (GCP)",
      "Git",
      "GitHub",
      "VSCode",
      "Postman",
    ],
  },
];

export const MARQUEE_ITEMS = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Java",
  "SQL",
  "React.js",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "Node.js",
  "Express.js",
  "REST API",
  "JWT Authentication",
  "Flask",
  "MongoDB",
  "AWS",
  "Google Cloud Platform (GCP)",
  "Git",
  "GitHub",
  "VSCode",
  "Postman",
  "Raspberry Pi",
  "AI/ML",
  "IoT",
  "OOP",
  "SDLC",
  "Agile Methodology",
];

export const ABOUT = {
  heading: "FROM RAW SIGNALS TO WORKING SOFTWARE.",
  bio: "I'm an Information Technology student and builder focused on connecting edge hardware, applied AI/ML, and full-stack cloud systems. I care about shipping clean, practical software that people can actually use.",
  education: [
    {
      degree: "Bachelor of Technology in Information Technology",
      institution: "Silver Oak University, Ahmedabad",
      period: "2023 — Present",
    },
    {
      degree: "Higher Secondary Certificate, Science Stream",
      institution: "Imperial Science School, Dhoraji · GSEB",
      period: "March 2023",
    },
    {
      degree: "Secondary School Certificate",
      institution: "Imperial Science School, Dhoraji · GSEB",
      period: "May 2021",
    },
  ],
  highlights: [
    {
      index: "01",
      title: "Google Student Ambassador",
      detail:
        "Led campus outreach and organised interactive product trial sessions for 15+ participants.",
      tag: "2026",
    },
    {
      index: "02",
      title: "AI/ML Internship",
      detail:
        "Hands-on internship experience applying AI/ML to real product problems.",
      tag: "Experience",
    },
    {
      index: "03",
      title: "Tic Tech Toe '26 Hackathon",
      detail:
        "Built GeoSpatial Site Readiness Analyzer at IEEE Student Branch, DA-IICT, 2026.",
      tag: "Hackathon",
    },
    {
      index: "04",
      title: "Aavishkar 2.0 Project Fair",
      detail: "Showcased MACTend at Silver Oak University, 2026.",
      tag: "Showcase",
    },
  ],
  certifications: [
    {
      index: "01",
      title: "Cloud Computing",
      issuer: "NPTEL, IIT Kharagpur",
      detail: "Elite Medal · Score 63%",
      year: "2024",
    },
    {
      index: "02",
      title: "HTML5 Training",
      issuer: "IIT Bombay",
      detail: "Score 80%",
      year: "2024",
    },
    {
      index: "03",
      title: "JavaScript Training",
      issuer: "IIT Bombay",
      detail: "Score 77.5%",
      year: "2024",
    },
    {
      index: "04",
      title: "Agentic AI: From Learner to Builder",
      issuer: "IBM",
      detail: null,
      year: "2025",
    },
    {
      index: "05",
      title: "Google Cloud Career Launchpad — Cyber Security Track",
      issuer: "Google Cloud",
      detail: null,
      year: "2025",
    },
  ],
};

export const CONTACT = {
  eyebrow: "GET IN TOUCH",
  heading: "LET'S BUILD SOMETHING REAL.",
  description:
    "Open to entry-level Python, AI/ML, and Cloud opportunities, internships, and collaborative software projects.",
  email: "aryansamani4046@gmail.com",
  phone: "+91 9879072148",
  phoneHref: "tel:+919879072148",
  location: "Ahmedabad, India",
  githubUrl: "https://github.com/aryan4046",
  instagramUrl: "https://www.instagram.com/aryan_ptl_03",
  linkedinUrl: LINKEDIN_URL,
  resumeUrl: PROFILE.resumeUrl,
};

export const FOOTER = {
  copyright: "© 2026 Aryan Samani",
};
