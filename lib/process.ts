/** How I work, and what I can offer. `proof` is the only part that states past experience, and it comes from the CV. */
export type Stage = { scene: string; side: "left" | "right"; name: string; title: string; text: string; groups: { name?: string; items: string[] }[]; proof?: string; note?: string };

export const directions = [
  { name: "Software engineering", text: "APIs, services, databases and cloud systems." },
  { name: "Website and application development", text: "Interfaces that work on every screen, connected to what is behind them." },
  { name: "Branding and digital product experience", text: "How a product looks, reads and feels. Offered as a service alongside the engineering." },
];

export const stages: Stage[] = [
  {
    scene: "board", side: "right", name: "Understanding the requirements", title: "Every solution starts with understanding.",
    text: "Before anything is designed, we agree on the problem and on what a good result looks like.",
    groups: [{ items: ["The business problem", "What customers need", "Functional requirements", "Technical constraints", "Expected outcomes", "A first plan of the product"] }],
  },
  {
    scene: "frame", side: "left", name: "Architecture and planning", title: "Before we build, we think.",
    text: "The structure is decided while it is still cheap to change.",
    groups: [{ items: ["Technical architecture", "Database design", "API contracts", "Technology selection", "Scalability", "Security", "Integrations"] }],
    proof: "I created a reusable Hexagonal Architecture template that is now used across client projects.",
  },
  {
    scene: "screens", side: "right", name: "Design and experience", title: "Making ideas visible.",
    text: "A rough sketch becomes a wireframe, and the wireframe becomes a screen people can try.",
    groups: [
      { name: "For software and websites", items: ["User flows", "Wireframes", "UI/UX design", "Responsive layouts", "Design systems", "Interactive prototypes"] },
      { name: "For branding", items: ["Brand identity", "Typography", "Color systems", "Visual direction", "Digital presence"] },
    ],
    note: "Design and branding are services I offer. They are not past client work listed in my CV.",
  },
  {
    scene: "approval", side: "left", name: "Customer approval", title: "Collaboration before implementation.",
    text: "You see it, question it and change it before it is built.",
    groups: [{ items: ["Present the design", "Review your feedback", "Refine the experience", "Confirm the requirements", "Get your approval"] }],
  },
  {
    scene: "workspace", side: "left", name: "Development and implementation", title: "Turning designs into working software.",
    text: "The approved design is built in small, reviewed steps, front to back.",
    groups: [
      { name: "Software", items: ["Back end", "Front end", "API integration", "Database", "Authentication and authorization", "Cloud", "Third-party integrations"] },
      { name: "Websites", items: ["Responsive front end", "Back-end integration", "CMS or dynamic content where needed", "Performance", "SEO"] },
      { name: "Branding", items: ["Visual assets", "Website integration", "A consistent digital brand"] },
    ],
    proof: "I build .NET APIs, microservices, and front ends in Angular, React and Next.js, secured with JWT, OAuth 2.0 and Azure API Management.",
  },
  {
    scene: "chip", side: "left", name: "AI integration", title: "Making software smarter.",
    text: "AI is not a chatbot placed on top of a website. It can be one more service in the system, connected to the same APIs, databases and workflows.",
    groups: [{ name: "What can be integrated", items: ["LLM-powered applications", "RAG", "Document intelligence", "AI-powered and semantic search", "Chat interfaces and assistants", "Document extraction", "AI-assisted workflows", "Process automation"] }],
    proof: "I have added features to .NET applications using RAG and Azure AI services. The list above shows possibilities, not completed projects.",
  },
  {
    scene: "testing", side: "right", name: "Testing and quality", title: "Reliability is engineered.",
    text: "Nothing passes because it looks finished. It passes because it was checked.",
    groups: [{ items: ["Functional testing", "Unit testing", "Integration testing", "API testing", "Performance testing", "Bug fixing", "Code reviews", "Security checks"] }],
    proof: "I use xUnit and code reviews, and test all AI-generated code before it is merged.",
  },
  {
    scene: "release", side: "left", name: "Deployment and delivery", title: "From development to reality.",
    text: "Releasing should be a routine, not an event.",
    groups: [{ items: ["CI/CD pipelines", "Cloud deployment", "Environment configuration", "Production readiness", "Monitoring", "Documentation", "Final delivery"] }],
    proof: "My Azure DevOps and GitHub Actions pipelines cut deployment time by 30%.",
  },
  {
    scene: "cycle", side: "right", name: "Continuous improvement", title: "Delivery is not the end.",
    text: "Software keeps changing with the business it serves.",
    groups: [{ items: ["Maintenance", "New features", "Performance improvements", "Scaling", "AI upgrades", "Technical improvements"] }],
  },
];

export const rag = [
  { name: "Documents", text: "Contracts, manuals, records: the knowledge a business already has.", part: 0 },
  { name: "Extraction", text: "The text is taken out of each file.", part: 0 },
  { name: "Chunking", text: "It is cut into short passages.", part: 1 },
  { name: "Embeddings", text: "Each passage becomes numbers that describe its meaning.", part: 1 },
  { name: "Vector search", text: "A question is compared with those numbers.", part: 1 },
  { name: "Retrieval", text: "The closest passages are collected.", part: 2 },
  { name: "LLM", text: "The model reads the question together with those passages.", part: 3 },
  { name: "Response", text: "The answer returns to the application, based on the documents.", part: 4 },
];
