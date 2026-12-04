import { withBase } from "./base-path";

export const site = {
  name: "Tim Chen",
  url: "https://timchen0326.github.io/portfolio-website",
  role: "Software developer",
  location: "Vancouver area",
  description:
    "Tim Chen is a software developer who builds integrations, automations and small tools that connect the apps people already use.",
  email: "timchen0326ca@gmail.com",
  github: "https://github.com/timchen0326",
  linkedin: "https://www.linkedin.com/in/timchen0326/",
  resume: withBase("/files/resume.pdf"),
};

export const nav = [
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
];

export type Job = {
  role: string;
  company: string;
  href?: string;
  period: string;
  summary: string;
  project?: string;
};

export const experience: Job[] = [
  {
    role: "Junior Software Engineer",
    company: "ElectionBuddy",
    href: "https://electionbuddy.com",
    period: "2025 – now",
    summary:
      "I run the automation layer that connects billing, accounting, sales and election services. I moved every finance automation from QuickBooks Online to NetSuite, scripted a cleanup of about 75,000 historical receipts, shipped fixes to the main Ruby codebase and mentored our new automation intern.",
    project: "electionbuddy",
  },
  {
    role: "Frontend Software Engineer Intern",
    company: "MAYOHR",
    period: "2024",
    summary:
      "Shipped features with TypeScript, React and REST APIs, including role-based access, D3 org charts and Redux state. Used Python for frontend testing.",
    project: "mayohr-intern",
  },
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "R", "Java", "Monkey C"] },
  { group: "Web", items: ["React", "Next.js", "Tailwind CSS", "Node.js", "Flask", "REST APIs"] },
  { group: "Integrations", items: ["Zapier", "Cloudflare Workers", "QuickBooks Online", "Pipedrive", "ClickUp", "Paperform", "Strava API"] },
  { group: "Data", items: ["pandas", "scikit-learn", "ggplot2", "Tableau", "Power BI"] },
];

export const courses: { dept: string; items: string[] }[] = [
  { dept: "Computer science", items: ["CSC108 Intro to Programming", "CSC148 Intro to Computer Science", "CSC165 Mathematical Expression and Reasoning", "CSC207 Software Design", "CSC209 Software Tools and Systems Programming", "CSC236 Theory of Computation", "CSC311 Machine Learning", "CSC343 Databases"] },
  { dept: "Statistics", items: ["STA257 Probability and Statistics I", "STA261 Probability and Statistics II", "STA302 Methods of Data Analysis I", "STA303 Methods of Data Analysis II", "STA304 Surveys, Sampling and Observational Data", "STA313 Data Visualization"] },
  { dept: "Mathematics", items: ["MAT137 Calculus with Proofs", "MAT224 Linear Algebra II", "MAT237 Multivariable Calculus", "MAT240 Algebra I", "MAT244 Ordinary Differential Equations", "MAT246 Concepts in Abstract Mathematics", "MAT301 Groups and Symmetries", "MAT334 Complex Variables", "APM346 Partial Differential Equations", "APM466 Mathematical Theory of Finance"] },
];
