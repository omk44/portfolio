// Central data configuration for Om Kapadiya's Portfolio

export const personalInfo = {
  monogram: "OK",
  firstName: "Om",
  fullName: "Om Kapadiya",
  eyebrow: "SOFTWARE ENGINEER",
  roles: [
    "Software Engineer",
    "Backend Developer",
    "ML & .NET Enthusiast",
    "Full-Stack Builder",
  ],
  bio: "8th-semester Computer Engineering student at Dharmsinh Desai University, building scalable systems with Python, .NET Core, and Machine Learning.",
  aboutLong:
    "I specialize in Python and full-stack .NET Core development (WebAPI), building robust, clean systems. I have a deep passion for Machine Learning, and while my core focus is software development, I also have a keen interest in System Design and DevOps.",
  email: "omkapadiya34@gmail.com",
  github: "https://github.com/omk44",
  linkedin: "https://www.linkedin.com/in/om-kapadiya-58423b287/",
  resumeUrl: "/master_resume_om.pdf",
  imageUrl: "/oms.jpeg",
  location: "Gujarat, India",
};

export const experiences = [
  {
    role: "Software Developer Intern",
    company: "Arishti DEV",
    duration: "May 2025 — Dec 2025",
    location: "8 Months",
    certificateUrl: "/arishti_intern.pdf",
    points: [
      "Engineered the interactive frontend and core logic for Advance Cyber Kiosk Plus, a digital forensic solution used by NFSU to scan mobile devices and USB storage for cyber threats.",
      "Developed the kiosk application using Qt Framework (QML & C++) and architected real-time, bi-directional client-server communication with a .NET backend utilizing WebSockets.",
      "Facilitated automated threat analysis modules to identify malicious applications and generate secure, tamper-proof forensic reports for institutional use.",
    ],
    tags: ["C++", "Qt / QML", ".NET Core", "WebSockets", "Digital Forensics"],
  },
];

export const projects = [
  {
    id: "aegis",
    title: "Aegis",
    badgeLabel: "AEGIS SCANNER",
    subtitle: "CVE-Based Host Vulnerability Scanner",
    desc: "An automated host vulnerability scanner with real-time notifications via Celery and Redis, combining deterministic CVSS mapping with Isolation Forest ML-based behavioral anomaly detection to secure hosts.",
    tags: ["Python", "Django", "Celery", "Redis", "Isolation Forest", "Docker"],
    liveLink: "",
    localSetup: true,
    sourceLink: "https://github.com/omk44/Automated-CVE-based-Host-Vulnerability-Scanner",
    imageUrl: "/Aegis.png",
    iconType: "shield",
  },
  {
    id: "ledgerlink",
    title: "LedgerLink",
    badgeLabel: "LEDGERLINK SAAS",
    subtitle: "Multi-Tenant Digital Khata & Smart Credit Management SaaS",
    desc: "Full-stack, multi-tenant business ledger and customer credit management SaaS built for retail and wholesale merchants with a decoupled ASP.NET Core 8.0 REST API, PostgreSQL (EF Core), and React 19 + TypeScript + Tailwind CSS SPA—streamlining QR-based POS billing, credit tracking, festival discounts, and automated SMTP reminders.",
    highlights: [
      {
        label: "Multi-Tenant Isolation",
        detail:
          "Shared-database, shared-schema multi-tenancy scoped by a server-verified ShopId (Guid) across all domain entities, ensuring strict tenant data isolation.",
      },
      {
        label: "RBAC & Team Management",
        detail:
          "Two-tier Owner & Admin hierarchy with atomic shop onboarding transactions and PostgreSQL-indexed global email uniqueness (IX_Admins_Email).",
      },
      {
        label: "Stateless JWT & Refresh Rotation",
        detail:
          "15-min JWT Bearer access tokens paired with SHA-256 hashed Refresh Tokens in HttpOnly cookies, silent 401 refresh, theft/reuse detection, BCrypt hashing, and 5-attempt lockout.",
      },
      {
        label: "QR POS & Auditable Ledger",
        detail:
          "Server-side QRCoder (ECCLevel.H) + browser html5-qrcode scanning for instant checkout, preserving UnitPrice/discount snapshots with SetNull referential integrity.",
      },
      {
        label: "Festival Discounts & SMTP Alerts",
        detail:
          "Rule-based festival discount engine with server-side checkout verification and MailKit/MimeKit TLS SMTP for payment reminders and password resets.",
      },
      {
        label: "Bento React SPA (i18n & Themes)",
        detail:
          "Responsive analytics dashboard with SVG recovery gauge, cashflow chart, printable receipts, 3 live themes (Aurora, Midnight, Sunset), and EN/HI/GU localization.",
      },
    ],
    tags: [
      "ASP.NET Core 8",
      "C#",
      "React 19",
      "TypeScript",
      "PostgreSQL",
      "EF Core",
      "JWT + Refresh Rotation",
      "Tailwind CSS",
      "QRCoder",
      "MailKit SMTP",
    ],
    liveLink: "https://ledger-link-sigma.vercel.app/",
    sourceLink: "https://github.com/omk44/LedgerLink",
    imageUrl: "/LedgerLink.png",
    iconType: "receipt",
  },
  {
    id: "optidoc",
    title: "OptiDoc",
    badgeLabel: "OPTIDOC",
    subtitle: "Hospital & Appointment Platform",
    desc: "Scalable MERN-stack booking system designed for high-traffic multi-specialist and government hospitals, featuring real-time notifications, an admin staff dashboard, and dedicated doctor portals.",
    tags: ["MongoDB", "Express.js", "React", "Node.js", "Real-Time"],
    liveLink: "https://opti-doc-n5wb-9x7zb50yv-omk44s-projects.vercel.app",
    sourceLink: "https://github.com/omk44/OptiDoc",
    imageUrl: "/OptiDoc.png",
    iconType: "hospital",
  },
];

export const techStack = [
  { name: "C / C++", iconKey: "cpp" },
  { name: "Python", iconKey: "python" },
  { name: "C#", iconKey: "csharp" },
  { name: "Java", iconKey: "java" },
  { name: "JavaScript", iconKey: "js" },
  { name: "TypeScript", iconKey: "ts" },
  { name: ".NET Core", iconKey: "dotnet" },
  { name: "Django", iconKey: "django" },
  { name: "React.js", iconKey: "react" },
  { name: "Next.js", iconKey: "nextjs" },
  { name: "Node.js", iconKey: "nodejs" },
  { name: "PostgreSQL", iconKey: "postgres" },
  { name: "SQLite", iconKey: "sqlite" },
  { name: "Redis", iconKey: "redis" },
  { name: "Docker", iconKey: "docker" },
  { name: "AI / ML", iconKey: "aiml" },
];

export const toolsAndPlatforms = [
  { name: "Linux", iconKey: "linux" },
  { name: "VS Code", iconKey: "vscode" },
  { name: "Visual Studio", iconKey: "visualstudio" },
  { name: "Firebase", iconKey: "firebase" },
  { name: "Git", iconKey: "git" },
  { name: "GitHub", iconKey: "github" },
  { name: "GitLab", iconKey: "gitlab" },
  { name: "Qt / QML", iconKey: "qt" },
];

export const achievements = [
  {
    iconType: "briefcase",
    title: "Software Developer Intern — Arishti DEV",
    desc: "Built Advance Cyber Kiosk Plus (Qt/QML + .NET WebSockets), a digital forensic solution deployed for NFSU mobile and USB threat scanning.",
  },
  {
    iconType: "trophy",
    title: "Competitive Programming — 190+ LeetCode & 2★ CodeChef",
    desc: "Solved 190+ algorithmic problems on LeetCode and reached a 1513 rating (2★) on CodeChef, sharpening data structures and system thinking.",
  },
];

export const research = [
  {
    title:
      "Aegis: An Integrated System for Automated Vulnerability Scanning and Behavioral Anomaly Detection using Isolation Forest",
    status: "Published • ECTI Transactions on CIT (Dec 2026)",
    preprintUrl: "/oms_publication.pdf",
    description:
      "Published in ECTI Transactions on Computer and Information Technology (Vol. 21, No. 1 • DOI: 10.37936/ecti-cit.2027211.267946).",
    points: [
      "Combines automated device discovery, parallelized NVD CVE matching, and a 12-dimensional behavioral feature vector using Isolation Forest.",
      "Built on Django, Celery, Redis, and WebSockets for real-time scan monitoring, rolling 5-scan baselines, and automated anomaly alerts.",
    ],
  },
];

export const certificates = [
  {
    name: "Programming in Java",
    issuer: "NPTEL",
    date: "Jan — April 2025",
    link: "/npteljava.pdf",
  },
  {
    name: "Code Clash 2.0",
    issuer: "Competition",
    date: "14 February 2025",
    link: "/codeclash.png",
  },
  {
    name: "Code Quest",
    issuer: "GDG Groups",
    date: "14 December 2024",
    link: "/codequest.pdf",
  },
];

export const education = {
  degree: "B.Tech in Computer Engineering",
  institution: "Dharmsinh Desai University",
  duration: "Class of 2027 • 8th Semester",
  cgpa: "8.00 CPI",
  details:
    "Focusing on software engineering, full-stack .NET & Python systems, machine learning, and system design.",
};

export const problemSolving = [
  {
    platform: "LeetCode",
    link: "https://leetcode.com/u/omk34/",
    stat: "190+ Solved",
  },
  {
    platform: "CodeChef",
    link: "https://www.codechef.com/users/omkapadiya4",
    stat: "1513 Rating (2★)",
  },
];

export const hobbies = [
  "Photography",
  "Traveling",
  "Reading",
  "Trekking",
  "Exploring ML Models",
  "System Design",
];
