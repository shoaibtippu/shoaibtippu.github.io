import { certifications, degrees, domains, nameOf, profile, projects, roles, type Project } from "./cv.ts";

/**
 * The terminal's knowledge. Every reply is prepared from lib/cv.ts; no AI model is involved.
 * To connect one later, write another Resolver and hand it to <Terminal resolve={...} />.
 */
export type Reply = { text: string; /** Offered as the next thing to ask. */ next?: string[]; href?: string; hrefLabel?: string; download?: string };
export type Resolver = (input: string) => Reply | Promise<Reply>;

const list = (items: string[]) => items.map((i, n) => `${n + 1}. ${i}`).join("\n");
const pad = (rows: [string, string][], width: number) => rows.map(([a, b]) => a.padEnd(width) + b).join("\n");
const domain = (name: string) => domains.find((d) => d.name === name)!.skills.map((s) => s.name);

const whoami = `${profile.name}\n${profile.headline} | ${profile.focus}\n${profile.location}`;
const experience = `${profile.years} of professional experience.\n\n${[...roles].reverse().map((r) => `${r.short.padEnd(21)}${r.company}\n${" ".repeat(21)}${r.title}`).join("\n")}`;
const projectList = list(projects.map((p) => [p.short, p.title].filter(Boolean).join(": ")));
/** One project, with only the facts that are known. */
const describe = (p: Project): Reply => ({
  text: [
    [p.short, p.title].filter(Boolean).join(": "),
    p.what,
    p.problem && `Problem: ${p.problem}`,
    p.purpose && `Purpose: ${p.purpose}`,
    p.role && `His role: ${p.role}.`,
    p.tech && `Technology: ${p.tech.join(", ")}.`,
    p.planned && `Planned: ${p.planned}`,
  ].filter(Boolean).join("\n\n"),
  next: ["projects", ...projects.filter((o) => o !== p).slice(0, 2).map((o) => `project ${o.id}`)],
  href: `#${p.id}`,
  hrefLabel: "Open its plate",
});
const education = degrees.map((d) => `${d.name}, ${d.school} (${d.status})`).join("\n");

export const commands: Record<string, { about: string; reply: Reply }> = {
  help: { about: "list the commands", reply: { text: "" } },
  whoami: { about: "who this is", reply: { text: whoami, next: ["experience", "specialization"] } },
  experience: { about: "roles and dates", reply: { text: experience, next: ["projects", "Has he worked with microservices?"] } },
  specialization: {
    about: "main areas of work",
    reply: { text: "C# / .NET / ASP.NET Core\nMicroservices & Serverless\nAzure & AWS Cloud\nClean / Hexagonal Architecture & CQRS\nRAG & Azure AI Services Integration", next: ["tech-stack", "projects"] },
  },
  "tech-stack": {
    about: "the stack in short",
    reply: {
      text: pad(
        [
          ["Back end:", "C#, .NET 6/8/9/10, ASP.NET Core Web API, EF Core, LINQ, gRPC"],
          ["Front end:", "React, Angular, Next.js, TypeScript, Tailwind CSS"],
          ["Data:", "SQL Server, PostgreSQL, MongoDB"],
          ["Cloud:", "Azure, AWS"],
          ["Messaging:", "Azure Service Bus, RabbitMQ"],
          ["DevOps:", "GitHub Actions, Azure DevOps Pipelines, Docker"],
        ],
        12,
      ),
      next: ["skills", "Does he have cloud experience?"],
    },
  },
  skills: { about: "every skill, by area", reply: { text: domains.map((d) => `${d.name}\n  ${d.skills.map((s) => s.name).join(", ")}`).join("\n"), next: ["certifications", "projects"] } },
  projects: { about: "all projects", reply: { text: projectList, next: projects.slice(0, 4).map((p) => `project ${p.id}`), href: "#projects", hrefLabel: "Open the projects chapter" } },
  project: { about: `one project, e.g. project ${projects[0].id}`, reply: { text: `Which one? Type project and a name:\n${projects.map((p) => `project ${p.id}`).join("\n")}`, next: projects.slice(0, 4).map((p) => `project ${p.id}`) } },
  education: { about: "degrees", reply: { text: education, next: ["certifications", "languages"] } },
  certifications: { about: "Microsoft certifications", reply: { text: certifications.join("\n"), next: ["education"] } },
  languages: { about: "spoken languages", reply: { text: profile.languages.join("\n"), next: ["contact"] } },
  contact: { about: "how to reach me", reply: { text: `Email     ${profile.email}\nLinkedIn  ${profile.linkedin.replace("https://", "")}\nGitHub    ${profile.github.replace("https://", "")}\nLocation  ${profile.location}`, href: "#contact", hrefLabel: "Write a letter" } },
  resume: { about: "download the CV", reply: { text: "The CV is ready as a PDF.", href: profile.cv, hrefLabel: `Download ${profile.cvName}`, download: profile.cvName } },
  history: { about: "what you have typed", reply: { text: "" } },
  clear: { about: "empty the screen", reply: { text: "" } },
};
commands.help.reply.text = `${pad(Object.entries(commands).map(([name, c]) => [name, c.about]), 17)}\n\nYou can also ask a question in plain English.`;
commands.help.reply.next = ["whoami", "Tell me about Shoaib.", "What projects has he worked on?"];

/** Questions, most specific first. `any` are word beginnings; one is enough. `all` must all be there. */
type Topic = { any?: string[]; all?: string[]; reply: Reply };
const topics: Topic[] = [
  { any: ["different", "unique", "stand out", "why hire", "why should", "better than", "best thing"], reply: { text: "I won't compare him with other developers, but this is what the CV shows:\n- A reusable Hexagonal Architecture template used across client projects\n- Azure API Management securing access to 30+ microservices\n- CI/CD pipelines that cut deployment time by 30%\n- Mentoring junior developers and running technical interviews", next: ["projects", "resume"] } },
  { any: ["strongest", "best at", "good at", "main skill", "strength", "expert"], reply: { text: "The CV does not rank his skills. His recent work is mostly microservices and serverless systems on Azure with .NET.", next: ["specialization", "projects"] } },
  { any: ["weakness", "salary", "rate ", "price", "cost", "notice period", "availab", "freelance", "remote", "relocat", "age", "married", "religion", "phone", "whatsapp", "number", "goal", "five years", "future"], reply: { text: "The CV does not say, so I won't guess. Please ask him directly.", href: "#contact", hrefLabel: "Write a letter" } },
  { any: [".net", "dotnet", "net 10", "net10", "c#", "csharp", "asp.net"], reply: { text: "Yes. His CV lists .NET 6, 8, 9 and 10, and his current role covers all four. He works with C#, ASP.NET Core Web API, Entity Framework Core and LINQ.", next: ["Has he worked with microservices?", "projects"] } },
  { any: ["microservice", "serverless", "distributed"], reply: { text: "Yes. At TEO International he set up Azure API Management to secure and control access to 30+ microservices. Among his projects, FDM is based on 30+ microservices that communicate with each other.", next: ["What is his experience with architecture?", "project fdm"] } },
  { any: ["hexagonal", "architecture", "cqrs", "solid", "design pattern", "clean code"], reply: { text: "He uses Hexagonal / Clean Architecture and CQRS. He created a reusable Hexagonal Architecture template that is now used across client projects.", next: ["projects", "tech-stack"] } },
  { any: ["copilot", "claude"], reply: { text: "He uses Claude Code and GitHub Copilot day to day, and reviews and tests all generated code before it is merged.", next: ["Has he worked with AI integrations?"] } },
  { any: ["ai ", "a.i", "artificial", "rag", "llm", "machine learning", "chatbot", "openai", "gpt"], reply: { text: "Yes. He has added AI features to .NET applications using Retrieval-Augmented Generation (RAG) and Azure AI services.", next: ["projects", "certifications"] } },
  { any: ["cloud", "azure", "aws", "amazon", "lambda"], reply: { text: `Azure: ${["Functions", "Service Bus", "Blob & Table Storage", "API Management"].join(", ")}.\nAWS: ${domain("AWS").join(", ")}.\nIn projects: FDM uses Azure Service Bus and Azure Functions, and Oktogrid uses multiple AWS services, including load balancing.`, next: ["Has he worked with microservices?", "skills"] } },
  { any: ["database", "sql", "postgres", "mongo", "data store"], reply: { text: "SQL Server (T-SQL, triggers, query optimization), PostgreSQL and MongoDB.", next: ["What results did he achieve?"] } },
  { any: ["front end", "frontend", "front-end", "react", "angular", "next.js", "nextjs", "typescript", "javascript", "rxjs", "tailwind"], reply: { text: `Yes. Front end: ${domain("Front end").join(", ")}. He built pages and components in React, Next.js and Angular at Codemaze and connected them to .NET APIs.`, next: ["experience", "skills"] } },
  { any: ["devops", "ci/cd", "cicd", "pipeline", "deploy", "docker", "github action", "test", "xunit"], reply: { text: "He built CI/CD pipelines in Azure DevOps and GitHub Actions that cut deployment time by 30%. His toolkit also includes Git, Docker and xUnit.", next: ["skills"] } },
  { any: ["security", "oauth", "jwt", "authenticat"], reply: { text: "JWT and OAuth 2.0 for API authentication and authorization, and Azure API Management to secure and control access to 30+ microservices.", next: ["Has he worked with microservices?"] } },
  { any: ["mentor", "interview", "lead", "team", "junior"], reply: { text: "He mentors junior developers on clean code and architecture standards, mainly through code reviews, and runs technical interviews for .NET roles covering system design and C#.", next: ["experience"] } },
  { any: ["result", "achiev", "metric", "impact", "improve"], reply: { text: "TEO International: 25% better process efficiency from SQL Server triggers, and 30% less deployment time from CI/CD pipelines.\nHe also set up Azure API Management to secure access to 30+ microservices.", next: ["projects", "resume"] } },
  { any: ["certif", "microsoft cert"], reply: commands.certifications.reply },
  { any: ["educat", "degree", "study", "studied", "universit", "master", "bachelor", "szabist", "riphah", "data science"], reply: commands.education.reply },
  { any: ["project", "portfolio", "built", "build", "plate"], reply: commands.projects.reply },
  { any: ["where does he work", "where do you work", "current job", "current role", "employer"], reply: { text: `He works at ${profile.employer} as a ${roles.at(-1)!.title}, since November 2023.`, next: ["experience"] } },
  { any: ["codemaze", "teo", "experience", "career", "work history", "job", "employ", "compan", "years"], reply: commands.experience.reply },
  { any: ["resume", "cv", "curriculum"], reply: commands.resume.reply },
  { any: ["contact", "email", "e-mail", "reach", "hire", "linkedin", "github", "call him"], reply: commands.contact.reply },
  { any: ["language", "speak", "english", "urdu"], reply: commands.languages.reply },
  { any: ["where", "location", "based", "live in", "lives", "islamabad", "pakistan"], reply: { text: `He is based in ${profile.location}.`, next: ["contact"] } },
  { any: ["kind of developer", "what kind", "what type", "specializ", "specialis", "what does he do", "what do you do"], reply: { text: "A Senior Full Stack Software Engineer working mainly with .NET and Azure.", next: ["specialization", "experience"] } },
  { any: ["stack", "skill", "technolog", "tools"], reply: commands["tech-stack"].reply },
  { any: ["who", "about", "shoaib", "tippu", "himself", "yourself", "introduce"], reply: { text: profile.summary.join("\n\n"), next: ["experience", "projects"] } },
  { any: ["hello", "hi ", "hey", "salam", "good morning", "good evening"], reply: { text: "Hello. Ask me about Shoaib's work, or type help to see the commands.", next: ["help", "Tell me about Shoaib."] } },
];

/** Skills named exactly, such as "gRPC", even when no topic mentions them. */
function skillReply(asked: string): Reply | undefined {
  for (const d of domains)
    for (const s of d.skills) {
      const key = s.name.toLowerCase().replace(/\s*\(.*/, "");
      if (!asked.includes(` ${key} `)) continue;
      return { text: s.used ? `Yes. ${s.name} is in his CV, and he used it in: ${s.used.join(", ")}.` : `Yes. ${s.name} is listed among his skills. The CV does not say where he used it.`, next: ["skills", "projects"] };
    }
}

/** Words that point to one project, besides its name. */
const hints: Record<string, string[]> = {
  fdm: ["booking", "data retrieval"],
  northstar: ["north star", "third-party", "third party", "twilio", "mailchimp", "sendgrid"],
  oktogrid: ["iot", "sensor", "connected device", "visualization"],
  mv: ["file management", "administration platform", "bill", "company document", "payment record"],
  smart: ["skill matrix", "skill tracking", "employee skill", "smart project", "about smart", "what is smart", "on smart", "in smart"],
  toss: ["attendance", "apply for leave", "reimburse"],
  tp24: ["tp-24", "tp 24", "onboard", "goal tracking", "deadline"],
};
const bare = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");
function projectReply(typed: string, asked: string): Reply | undefined {
  if (typed.startsWith("project ")) {
    const wanted = bare(typed.slice(8));
    const p = projects.find((o, i) => [o.id, bare(o.short), bare(o.title), String(i + 1), `0${i + 1}`].includes(wanted));
    if (p) return describe(p);
  }
  const p = projects.find((o) => (o.id !== "smart" && o.short && asked.includes(` ${o.short.toLowerCase()} `)) || asked.includes(` ${o.id} `) && o.id !== "smart" || hints[o.id]?.some((k) => asked.includes(` ${k}`)));
  if (!p) return;
  const reply = describe(p);
  // Nothing is claimed that the notes do not say.
  if (!p.role && /\b(role|lead|led|build|built|design|designed|architect|his part|contribut)/.test(asked)) reply.text += `\n\nHis exact role on ${nameOf(p)} is not stated, so I won't guess.`;
  if (p.id !== "northstar" && /\b(employer|company|client|customer|belong|when|year|team size)/.test(asked)) reply.text += "\n\nThe notes do not say more than this, so I won't guess.";
  return reply;
}

export const resolveFromCv: Resolver = (input) => {
  const typed = input.trim().toLowerCase();
  if (Object.hasOwn(commands, typed)) return commands[typed].reply;
  const asked = ` ${typed.replace(/[?!,;:"']/g, " ").replace(/\.(?=\s|$)/g, " ").replace(/\s+/g, " ")} `;
  const hit = topics.find((t) => t.any?.some((k) => asked.includes(` ${k}`)));
  return (
    projectReply(typed, asked) ??
    skillReply(asked) ??
    hit?.reply ?? {
      text: "I can't answer that from the CV or the project notes, so I won't guess. Try one of these, or type help.",
      next: ["Tell me about Shoaib.", "What projects has he worked on?", "help"],
    }
  );
};
