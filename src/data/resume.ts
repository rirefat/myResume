export interface ProfileLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  details: string;
}

export interface ProjectItem {
  name: string;
  meta: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface PublicationItem {
  title: string;
  venue: string;
  doi: string;
  researchGateLabel: string;
  researchGateUrl: string;
  highlights: string[];
}

export interface ResumeData {
  name: string;
  headline: string;
  location: string;
  phone: string;
  phoneHref: string;
  email: string;
  pdfPath: string;
  pdfDownloadName: string;
  links: ProfileLink[];
  summary: string;
  experience: ExperienceItem[];
  technicalSkills: SkillGroup[];
  managementSkills: SkillGroup[];
  projects: ProjectItem[];
  education: EducationItem[];
  publication: PublicationItem;
  languages: string[];
}

export const resumeData: ResumeData = {
  name: "RAFIUL ISLAM REFAT",
  headline: "Full Stack Web Developer | Operations Manager",
  location: "Dhaka, Bangladesh",
  phone: "+880 1724082287",
  phoneHref: "tel:+8801724082287",
  email: "rirefat.official@gmail.com",
  pdfPath: "/Rafiul-Islam-Refat-Resume.pdf",
  pdfDownloadName: "Rafiul-Islam-Refat-Resume.pdf",
  links: [
    {
      label: "linkedin.com/in/rirefat",
      href: "https://www.linkedin.com/in/rirefat/",
    },
    {
      label: "rafiulrefat.vercel.app",
      href: "https://rafiulrefat.vercel.app/",
    },
    {
      label: "github.com/rirefat",
      href: "https://github.com/rirefat",
    },
  ],
  summary:
    "Full Stack Web Developer and Operations Manager with over two years in tech. Builds web applications with the MERN stack and Next.js, including a payment marketplace and role based business portals. Leads a team of sales, UI/UX and developers at FB International BD, and was promoted from Web Developer to Operations Manager within six months. Plans work in Agile cycles and a three month team plan, tracks progress against deadlines and reports to management daily. Led the development of an internal HR and payroll system with a custom fingerprint attendance device. Turns client requirements into working software and communicates with clients in fluent English. Handles sensitive employee and payroll data with discretion.",
  experience: [
    {
      role: "Operations Manager",
      company: "FB International BD, Dhaka",
      period: "Apr 2025 to Present",
      highlights: [
        "Lead a team of sales, UI/UX and developers, set priorities and follow up so client and internal projects meet their deadlines.",
        "Plan timelines in Agile cycles, divide team capacity across concurrent projects and clear blockers early.",
        "Send daily written progress reports to management on task status, blockers, and next steps.",
        "Train and assess the team through a skills evaluation exam and a three month team plan, and support upskilling and recruitment.",
        "Lead the development of an internal HR and payroll system with a custom fingerprint attendance device, replacing manual tracking.",
        "Manage client communication, requirements, quotations and documentation for direct and Fiverr clients.",
        "Keep writing code alongside management work, turn business requirements into technical tasks, and use AI tools such as Cursor and Claude Code to work faster.",
      ],
    },
    {
      role: "Web Developer",
      company: "FB International BD, Dhaka",
      period: "Nov 2024 to Apr 2025",
      highlights: [
        "Delivered custom web and WordPress projects on schedule and was promoted to Operations Manager within six months.",
        "Built and deployed full stack applications with the MERN stack and Next.js.",
      ],
    },
    {
      role: "Web Developer",
      company: "Luminar Technology",
      period: "Jan 2024 to Oct 2024",
      highlights: [
        "Built and maintained web applications for clients as part of a development team, working on both frontend and backend features.",
        "Learned modern development practices while working in a team.",
      ],
    },
  ],
  technicalSkills: [
    {
      category: "Frontend",
      details:
        "React, Next.js, JavaScript, TypeScript, Tailwind CSS, Radix UI, TanStack Query, Recharts, Framer Motion",
    },
    {
      category: "Backend & Databases",
      details:
        "Node.js, Express, MongoDB, PostgreSQL, Prisma, Firebase, Supabase, REST APIs, WordPress",
    },
    {
      category: "Authentication & Integrations",
      details:
        "JWT, Role Based Access Control (RBAC), PayPal API, split payments, third party API integrations",
    },
    {
      category: "AI Development Tools",
      details: "Cursor, Claude Code, GitHub Copilot",
    },
    {
      category: "Tools & Analytics",
      details:
        "Jira, Notion, Figma, Microsoft Excel, Google Sheets, Postman, Git/GitHub",
    },
  ],
  managementSkills: [
    {
      category: "Team Leadership & People Management",
      details:
        "Leads a team of sales, UI/UX and developers and was promoted from Web Developer to Operations Manager within six months. Delegation and task prioritization, mentoring and training, performance reviews through a skills exam and a three month team plan, conflict resolution and recruitment support.",
    },
    {
      category: "Strategy & Operations",
      details:
        "Project planning and execution, setting priorities and choosing between competing demands, coordination across teams, process improvement (led an internal HR and payroll system with a custom fingerprint attendance device to replace manual tracking), resource allocation, deadline management, KPI and performance tracking, three month planning and daily written reports to management.",
    },
    {
      category: "Product & Project Management",
      details:
        "Product ownership, roadmap and priority setting, requirement gathering, Agile/Scrum, decisions based on dashboards and metrics, working across design and development teams, and turning business requirements into technical tasks.",
    },
    {
      category: "Client Management",
      details:
        "Communication, requirements, quotations and documentation for direct and Fiverr clients.",
    },
    {
      category: "Confidentiality & Data Handling",
      details:
        "Built and manage HR, payroll and attendance systems that hold sensitive employee and financial data.",
    },
  ],
  projects: [
    {
      name: "HRM & Payroll System with Custom Fingerprint Attendance Device",
      meta: "(Team Lead)",
      highlights: [
        "Led the team across planning, task delegation and delivery for both the software and the hardware side of the product.",
        "Managed the HR and payroll software together with a custom fingerprint attendance device, replacing manual attendance tracking.",
        "Coordinated requirements, progress and blockers between developers and stakeholders to keep the build on schedule.",
      ],
    },
    {
      name: "SurfShare: Surf Photography Marketplace",
      meta: "(React/Next.js, Node.js, PayPal API)",
      highlights: [
        "Designed a marketplace connecting photographers and buyers, with a map of surf spots and photo browsing and filtering by location.",
        "Implemented split payments through the PayPal API and secure download links that expire for licensed high resolution images.",
        "Built an automated watermarking and thumbnail process and an admin dashboard for content moderation, contributor management and payout oversight.",
      ],
    },
    {
      name: "Alan Ludewig Consulting: Health & Safety Compliance Portal",
      meta: "(Next.js, TypeScript, Tailwind CSS, TanStack Query)",
      highlights: [
        "Built a responsive web app with public consulting pages and role based dashboards for clients and admins.",
        "Developed step by step workflows for RAMS, COSHH risk assessments, method statements, permits to work and inspections, with status and review screens.",
        "Created member tools for organizing documents, booking site visits, subscriptions, training and support.",
      ],
    },
    {
      name: "Employee Performance Tracker",
      meta: "(React, TypeScript, Tailwind CSS, Recharts)",
      highlights: [
        "Built a dashboard to track and visualize employee attendance and performance, with live filtering and interactive charts.",
        "Added automatic flagging of low attendance and status indicators to simplify HR reporting for managers.",
        "Built a responsive single page interface in React and TypeScript with animated transitions and a copy button for credentials.",
      ],
    },
  ],
  education: [
    {
      degree: "B.Sc. in Electrical and Electronic Engineering",
      institution: "BRAC University, Dhaka",
      period: "2018 to 2022",
    },
  ],
  publication: {
    title:
      "Design and Assessment of a LiFi Based Home Automation System: An Alternative to WiFi and Bluetooth Communication System",
    venue: "IEEE Conference Publication, ICAISS 2023 | Coauthored",
    doi: "10.1109/ICAISS58487.2023.10250763",
    researchGateLabel: "researchgate.net/publication/374106573",
    researchGateUrl:
      "https://www.researchgate.net/publication/374106573_Design_and_Assessment_of_a_Li-Fi_Based_Home_Automation_System_An_Alternative_to_Wi-Fi_and_Bluetooth_Communication_System",
    highlights: [
      "Designed a LiFi home automation system using sensors, as a secure and low cost alternative to WiFi and Bluetooth.",
      "Built a prototype validated in Proteus and compared LiFi with WiFi and Bluetooth on cost, security and speed.",
    ],
  },
  languages: [
    "Bangla (Native)",
    "English (Fluent, professional working proficiency)",
  ],
};
