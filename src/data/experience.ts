export type Experience = {
  id: string;
  role: string;
  company: string;
  period: string;
  start: string;
  /** Omitted while the role is ongoing. */
  end?: string;
  location?: string;
  /** True for the position currently held. */
  current?: boolean;
  /** Named deliverable, where the role centred on one. */
  project?: string;
  /** Short task list. Use `highlights` instead when each item needs a sentence. */
  responsibilities?: string[];
  /** Titled areas of work with a full description. */
  highlights?: { title: string; detail: string }[];
  /** Tooling the role runs on, shown as chips. */
  stack?: string[];
  projectSlug?: string;
};

export const experience: Experience[] = [
  {
    id: "dr-joshis",
    role: "Data Analyst & Web Developer",
    company: "Dr. Joshi's Holistic Multispecialty Clinic",
    period: "Aug 2026 – Present",
    start: "2026-08",
    location: "Mumbai, Maharashtra, India",
    current: true,
    highlights: [
      {
        title: "Data Analysis & Reporting",
        detail:
          "Analyzed patient, billing, and operational data across 6 clinics using SQL and Python. Identified inactive patients, overdue follow-ups, and data-quality issues, generating actionable Excel reports for management.",
      },
      {
        title: "Pricing & Revenue Management",
        detail:
          "Implemented pricing rules, 25% discount limits, approval-based exceptions up to 50%, GST-aware billing, and audit logs to prevent price leakage and improve revenue accuracy.",
      },
      {
        title: "Database & Inventory Management",
        detail:
          "Managed PostgreSQL databases with 100+ version-controlled migrations, backups, and audit trails. Analyzed 180-day sales history for inventory reconciliation and stock optimization.",
      },
    ],
    stack: ["SQL", "Python", "PostgreSQL", "Excel", "MongoDB", "Express", "React", "Node.js", "Zoho Creator", "Make.com", "Claude"],
  },
  {
    id: "paarsh",
    role: "Data Science Intern",
    company: "Paarsh Infotech Pvt. Ltd.",
    period: "January 2, 2026 – June 30, 2026",
    start: "2026-01-02",
    end: "2026-06-30",
    project: "SurplusLink — AI-Powered Food Donation Management System",
    responsibilities: [
      "Data Science",
      "Dataset generation",
      "Workflow development",
      "Data analysis",
      "Insights generation",
      "NGO food delivery project",
    ],
    stack: ["Python", "Synthetic data generation", "CRM analytics"],
    projectSlug: "food-donation-system",
  },
];

export type Education = {
  id: string;
  institution: string;
  program: string;
  period?: string;
  score: string;
  scoreLabel: string;
};

export const education: Education[] = [
  {
    id: "gcoej",
    institution: "Government College of Engineering, Jalgaon",
    program: "B.Tech Computer Engineering",
    period: "2022–2026",
    score: "8.13",
    scoreLabel: "CGPA",
  },
  {
    id: "mj",
    institution: "M.J. College, Jalgaon",
    program: "HSC",
    score: "79%",
    scoreLabel: "Score",
  },
  {
    id: "lnsv",
    institution: "L.N.S.V., Jalgaon",
    program: "SSC",
    score: "97%",
    scoreLabel: "Score",
  },
];
