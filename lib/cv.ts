/**
 * Everything the site says about me as fact comes from here.
 * The roles, skills, degrees and certifications come from my CV. The projects come from my own project notes.
 */

export const profile = {
  name: "Muhammad Shoaib Tippu",
  shortName: "Shoaib Tippu",
  headline: "Senior Full Stack Software Engineer",
  focus: ".NET | Azure & AI",
  employer: "TEO International",
  location: "Islamabad, Pakistan",
  years: "3+ years",
  email: "shoaibtippu123@gmail.com",
  linkedin: "https://linkedin.com/in/shoaibtippu",
  github: "https://github.com/shoaibtippu",
  cv: `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/resume/MuhammadShoaibTippu_CV.pdf`,
  cvName: "MuhammadShoaibTippu_CV.pdf",
  languages: ["English (Proficient, Professional Working)", "Urdu (Native)"],
  summary: [
    "I am a Senior Full Stack Software Engineer with 3+ years of professional experience building enterprise applications with C#, .NET 6/8/9/10, ASP.NET Core and SQL Server, and front ends in Angular, React and Next.js.",
    "My recent work is mostly microservices and serverless systems on Azure, designed with Hexagonal / Clean Architecture and CQRS and released through Azure DevOps and GitHub Actions pipelines.",
    "I also build AWS-hosted backend services and add AI features to .NET applications using Retrieval-Augmented Generation (RAG) and Azure AI services.",
  ],
  /** The first is my headline. The rest are areas of work, not job titles. */
  areas: [
    "Senior Full Stack Software Engineer",
    ".NET Engineer",
    "Microservices & Serverless Engineer",
    "Angular, React & Next.js Developer",
    "Azure & AWS Cloud Engineer",
    "RAG & Azure AI Integration",
  ],
};

/** Not in the CV. Shown only while developing, never on the published site. */
export const toConfirm = ["[SHOAIB TO CONFIRM: career direction]"];

export const roles = [
  {
    company: "Codemaze",
    title: "Software Engineer (Full Stack .NET)",
    period: "September 2021 - October 2023",
    short: "Sep 2021 - Oct 2023",
    lead: "The first professional chapter: APIs, the interfaces that use them, and the messages that pass between services.",
    did: [
      "Developed RESTful APIs with .NET 6 and Entity Framework Core, using the Repository Pattern for data access.",
      "Built and maintained backend services on AWS using EC2, S3, Lambda and API Gateway.",
      "Built front-end pages and components in React, Next.js and Angular with TypeScript, and connected them to .NET APIs.",
      "Used RabbitMQ for asynchronous messaging between services in a distributed system.",
      "Worked in Agile/Scrum sprints and delivered features on schedule.",
    ],
    problems: "Data access, connecting front ends to APIs, and asynchronous communication between services.",
    tech: [".NET 6", "Entity Framework Core", "AWS EC2", "S3", "Lambda", "API Gateway", "React", "Next.js", "Angular", "TypeScript", "RabbitMQ"],
    metrics: [] as { value: string; text: string }[],
  },
  {
    company: "TEO International",
    title: "Senior Software Engineer (Full Stack .NET)",
    period: "November 2023 - Present",
    short: "Nov 2023 - Present",
    lead: "The work grows from building services to also shaping architecture, delivery, AI integration and the growth of other engineers.",
    did: [
      "Design and maintain enterprise applications on .NET 6/8/9/10 for insurance and multi-product service platforms.",
      "Added AI features to .NET applications using RAG and Azure AI services.",
      "Created a reusable Hexagonal Architecture template now used across client projects, which made the code more modular and new developers faster to onboard.",
      "Set up Azure API Management to secure and control access to 30+ microservices.",
      "Wrote SQL Server triggers that enforce business rules and data integrity.",
      "Built CI/CD pipelines in Azure DevOps and GitHub Actions.",
      "Use Claude Code, GitHub Copilot and RAG-based tools for coding and debugging, and review and test all generated code before it is merged.",
      "Run technical interviews for .NET roles, assessing candidates on system design and C#.",
      "Mentor junior developers on clean code and architecture standards, mainly through code reviews.",
    ],
    problems: "Securing access to many services, keeping codebases modular, protecting data integrity, automating releases, and adding AI to existing software.",
    tech: [".NET 6/8/9/10", "Azure API Management", "Azure AI services", "RAG", "SQL Server", "Azure DevOps", "GitHub Actions", "Hexagonal Architecture"],
    metrics: [
      { value: "30+", text: "microservices behind Azure API Management" },
      { value: "25%", text: "better process efficiency, from SQL Server triggers" },
      { value: "30%", text: "less deployment time, from CI/CD pipelines" },
    ],
  },
];

const FDM = "FDM";
const OKTOGRID = "Oktogrid";
const SMART = "SMART";
const TEO = "TEO International";
const CODEMAZE = "Codemaze";

type Skill = { name: string; /** The jobs and projects I can tie it to. Empty: part of the toolkit. */ used?: string[] };
export type Domain = { name: string; text: string; /** A project that used the area as a whole. */ project?: { name: string; how: string }; skills: Skill[] };

export const domains: Domain[] = [
  {
    name: "Back end",
    text: "The core of a system: the APIs and services that hold its business logic.",
    skills: [
      { name: "C#" },
      { name: ".NET 6 / 8 / 9 / 10", used: [TEO, CODEMAZE, SMART] },
      { name: "ASP.NET Core Web API" },
      { name: "Entity Framework Core", used: [CODEMAZE] },
      { name: "LINQ" },
      { name: "RESTful APIs", used: [CODEMAZE] },
      { name: "Swagger / OpenAPI" },
      { name: "gRPC" },
    ],
  },
  {
    name: "Front end",
    text: "The part people touch. It turns services into something usable.",
    skills: [
      { name: "React (Hooks, Redux)", used: [CODEMAZE] },
      { name: "Angular", used: [CODEMAZE] },
      { name: "RxJS" },
      { name: "Next.js", used: [CODEMAZE] },
      { name: "TypeScript", used: [CODEMAZE] },
      { name: "JavaScript" },
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "Bootstrap" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    name: "Databases",
    text: "Where the truth of a system lives, and where its rules can be protected.",
    skills: [
      { name: "SQL Server (T-SQL, Triggers, Query Optimization)", used: [TEO] },
      { name: "PostgreSQL" },
      { name: "MongoDB" },
    ],
  },
  {
    name: "Azure",
    text: "Serverless functions, messaging and storage, behind one managed gateway.",
    skills: [
      { name: "Azure Functions (HTTP and Service Bus triggers)", used: [FDM] },
      { name: "Azure Service Bus", used: [FDM] },
      { name: "Azure Blob & Table Storage" },
      { name: "Azure API Management", used: [TEO] },
    ],
  },
  {
    name: "AWS",
    text: "Backend services hosted, secured and monitored on AWS.",
    project: { name: OKTOGRID, how: "multiple AWS services, including load balancing" },
    skills: [
      { name: "EC2", used: [CODEMAZE] },
      { name: "S3", used: [CODEMAZE] },
      { name: "Lambda", used: [CODEMAZE] },
      { name: "API Gateway", used: [CODEMAZE] },
      { name: "IAM" },
      { name: "CloudWatch" },
    ],
  },
  {
    name: "AI integration",
    text: "AI features inside .NET applications, and AI tools in daily development.",
    skills: [
      { name: "RAG and RAG pipelines", used: [TEO] },
      { name: "Azure AI Services", used: [TEO] },
      { name: "Claude Code", used: [TEO] },
      { name: "GitHub Copilot", used: [TEO] },
    ],
  },
  {
    name: "Architecture",
    text: "The structure that lets everything else change without breaking.",
    skills: [
      { name: "Microservices", used: [TEO] },
      { name: "Hexagonal Architecture", used: [TEO] },
      { name: "Clean Architecture" },
      { name: "CQRS" },
      { name: "SOLID" },
      { name: "Design Patterns" },
    ],
  },
  {
    name: "Security & messaging",
    text: "Who may enter, and how services talk without waiting for each other.",
    skills: [
      { name: "JWT and OAuth 2.0" },
      { name: "Azure Service Bus", used: [FDM] },
      { name: "RabbitMQ", used: [CODEMAZE] },
    ],
  },
  {
    name: "DevOps & quality",
    text: "How code is tested, reviewed and released.",
    skills: [
      { name: "GitHub Actions", used: [TEO] },
      { name: "Azure DevOps Pipelines", used: [TEO] },
      { name: "Git" },
      { name: "Docker" },
      { name: "xUnit" },
      { name: "Code Review", used: [TEO] },
      { name: "Debugging" },
      { name: "Performance Optimization" },
    ],
  },
  {
    name: "Other tools",
    text: "Further tools I use around the main stack.",
    skills: [
      { name: "Sanity CMS" },
      { name: "FastAPI" },
      { name: "Visual Studio" },
      { name: "VS Code" },
    ],
  },
];

/** `short` can be changed or left empty at any time: only the title is then shown. `id` is the link and the terminal name. */
export type Project = { id: string; short: string; title: string; what: string; problem?: string; purpose?: string; planned?: string; role?: string; tech?: string[] };

export const projects: Project[] = [
  {
    id: "fdm",
    short: FDM,
    title: "Booking and Data Retrieval Platform",
    what: "Software for user bookings and data retrieval, based on 30+ microservices that communicate with each other.",
    tech: ["Azure Service Bus", "queues", "multiple Azure Functions"],
  },
  {
    id: "northstar",
    short: "North Star",
    title: "Third-Party Integration Platform",
    problem: "TEO has delivered customer projects for over 18 years, often integrating services such as Twilio, Mailchimp and SendGrid. Each integration meant repeating similar setup and configuration.",
    what: "A centralized platform started by TEO. Developers register and manage third-party services in one place, then integrate them into their applications quickly and consistently.",
    planned: "A self-hosted deployment option is planned. It would give organizations more privacy and control over their data.",
  },
  {
    id: "oktogrid",
    short: OKTOGRID,
    title: "IoT Data Management and Visualization System",
    what: "A system that manages data generated by connected IoT devices and presents it to users visually.",
    tech: ["multiple AWS services, including load balancing"],
  },
  {
    id: "mv",
    short: "MV",
    title: "Digital File and Business Administration Platform",
    problem: "Smaller businesses need a faster way to manage administration, store and retrieve data, and share it while maintaining privacy compliance.",
    what: "A file management system where users save company documents and payment records. They receive notifications for things such as bill payments, according to their needs.",
    purpose: "To save time for business owners.",
  },
  {
    id: "smart",
    short: SMART,
    title: "Employee Skill Matrix and Tracking System",
    what: "A system for recording and tracking employee skills.",
    role: ".NET Developer",
  },
  {
    id: "toss",
    short: "TOSS",
    title: "Employee Attendance and Management System",
    what: "A system for managing attendance, where employees can apply for leave and reimbursements.",
  },
  {
    id: "tp24",
    short: "TP-24",
    title: "Team Onboarding and Goal Tracking System",
    what: "A system for onboarding teams onto a project, setting goals and meeting deadlines.",
  },
];
export const nameOf = (p: Project) => p.short || p.title;

export const degrees = [
  { name: "MS Data Science", school: "SZABIST University", place: "Islamabad, Pakistan", status: "In Progress" },
  { name: "Bachelor of Software Engineering", school: "Riphah International University", place: "", status: "2023" },
];

export const certifications = [
  "Microsoft Certified: .NET Fundamentals",
  "Microsoft Certified: GitHub Copilot Fundamentals",
  "Microsoft Certified: Accelerate App Development Using GitHub Copilot",
];

export const chapters = [
  { id: "introduction", label: "Introduction" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "process", label: "Process" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
