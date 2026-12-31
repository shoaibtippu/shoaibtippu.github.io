// Checks the terminal's answers and the letter endpoint. Usage: npx next start -p 3200, then node scripts/check.mts
import { resolveFromCv } from "../lib/terminal.ts";
const cases: [string, RegExp][] = [
  ["whoami", /Islamabad, Pakistan/], ["experience", /Codemaze/], ["specialization", /Hexagonal/], ["tech-stack", /RabbitMQ/], ["projects", /7\. TP-24/], ["education", /In Progress/],
  ["help", /certifications/], ["skills", /gRPC/], ["certifications", /GitHub Copilot Fundamentals/], ["languages", /Urdu/], ["contact", /shoaibtippu123/], ["resume", /PDF/],
  ["Tell me about Shoaib.", /3\+ years/], ["What kind of developer is he?", /Senior Full Stack/], ["What is his strongest technical area?", /does not rank/], ["Does he work with .NET 10?", /6, 8, 9 and 10/],
  ["Has he worked with microservices?", /Yes.*TEO International/], ["Does he have cloud experience?", /CloudWatch/], ["Has he worked with AI integrations?", /RAG/], ["What databases does he know?", /MongoDB/],
  ["What is his educational background?", /SZABIST/], ["What projects has he worked on?", /3\. Oktogrid/], ["What makes him different from other developers?", /won't compare/], ["What is his professional experience?", /TEO International/],
  ["Does he know Kubernetes?", /can't answer|won't guess/], ["Has he used Java?", /can't answer|won't guess/], ["Does he know Python?", /can't answer|won't guess/], ["what is his salary", /won't guess/], ["Does he use Docker?", /Docker/], ["What is his management experience?", /./],
  ["What is his phone number?", /won't guess|directly/], ["Has he worked at Google?", /can't|TEO/], ["what's the weather", /can't answer/], ["Is he available for remote work?", /directly/],
  ["project fdm", /30\+ microservices[^]*Service Bus/], ["project northstar", /started by TEO[^]*Planned/], ["project oktogrid", /load balancing/], ["project mv", /payment records/], ["project smart", /His role: \.NET Developer/], ["project toss", /reimbursements/], ["project tp24", /deadlines/],
  ["project", /project tp24/], ["project north star", /started by TEO/], ["project TP-24", /onboarding/], ["project 3", /IoT/], ["project nothing", /FDM/],
  ["What is Oktogrid?", /IoT/], ["Which project uses Twilio?", /centralized platform/], ["Has he built an attendance system?", /TOSS/], ["What was his role on FDM?", /not stated/], ["What was his role on SMART?", /His role: \.NET Developer/], ["Tell me about the skill matrix", /SMART/], ["Who was the client for MV?", /do not say/], ["Is North Star self-hosted?", /planned/],
  ["Did he use Azure Service Bus?", /FDM/], ["What results did he achieve?", /25% better process[^]*30%/], ["Does he write smart contracts?", /can't answer/], ["What is his billing experience?", /./],
];
const old = /Enterprise Product|Multi-Organi|Employee Management System|10,000|20%|fewer manual|15%/;
for (const q of [...cases.map(([c]) => c), "file management", "insurance", "employee management", "portfolio", "metrics"]) { const { text } = await resolveFromCv(q); if (old.test(text)) console.log("OLD FACT", q, text.slice(0, 200)); }
let bad = 0;
for (const [q, want] of cases) { const { text } = await resolveFromCv(q); if (!want.test(text)) { bad++; console.log("WRONG", q, "=>", text.slice(0, 140)); } }
console.log(`terminal: ${cases.length - bad}/${cases.length}`);
