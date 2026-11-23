export const processSteps = [
  { n: "01", title: "Discover", text: "Understand your business, users, requirements and objectives." },
  { n: "02", title: "Define", text: "Establish scope, architecture, priorities and technical approach." },
  { n: "03", title: "Build", text: "Develop using modern engineering practices and technologies." },
  { n: "04", title: "Validate", text: "Test, review and refine before production." },
  { n: "05", title: "Deploy", text: "Launch and establish the required production environment." },
  { n: "06", title: "Evolve", text: "Optimize, improve and scale as your business grows." },
] as const;

export const whyHegtavic = [
  { title: "Engineering That Solves Business Problems", text: "We build technology around real business needs, not technology for its own sake." },
  { title: "AI With Practical Purpose", text: "We focus on AI that can improve decisions, automate workflows and create measurable value." },
  { title: "Built for the Long Term", text: "We design solutions for maintainability, scalability and continuous evolution." },
  { title: "Collaborative by Design", text: "We work alongside clients as an extension of their team and objectives." },
  { title: "Value Beyond Delivery", text: "Our goal is not simply to complete a project, but to create technology that continues delivering value." },
] as const;

export const partnershipModels = [
  { title: "Dedicated Engineering Teams", text: "Add experienced technical talent to your existing team, working as an extension of it.", fits: "Ongoing product work where continuity matters more than flexibility.", href: "/expertise/dedicated-teams" },
  { title: "Project-Based Development", text: "Bring us a defined challenge and we'll help take it from concept to production.", fits: "A well-understood problem with a real boundary around it.", href: "/expertise/software-product-engineering" },
  { title: "Technology Partnership", text: "Work with Hegtavic as an extended technology capability for your organization.", fits: "Long-term capability, including ongoing maintenance and support.", href: "/partnership" },
] as const;

export const engagement = [
  { title: "Small, senior teams", text: "We staff squads of two to four experienced engineers rather than large blended teams. Being explicitly small and senior sets the right expectation from the first conversation." },
  { title: "Continuity by design", text: "Rotation is what destroys the value of a long engagement. Handovers are planned with overlap, and an unplanned rotation is treated as our failure, not yours." },
  { title: "Overlapping working hours", text: "For North American engagements our engineers work afternoons and evenings Pakistan time — morning on the US East Coast. One named engineer is reachable in your working hours." },
  { title: "A named engineering partner", text: "Engineering delivery is carried out with JezeroX, our AI and software engineering partner. You know who builds your system before you commission it, not after.", link: { href: "https://jezerox.com", label: "jezerox.com" } },
  { title: "You own what we build", text: "Code in your repository, infrastructure on your accounts, documentation written to be handed over. Every engagement is designed to be able to end." },
] as const;

export const principles = ["Innovation", "Client Success", "Engineering Excellence", "Transparency", "Integrity", "Collaboration", "Continuous Learning"] as const;

export const industries = [
  { title: "Retail & FMCG", text: "Consumer brands and distributors, from digital presence to operational systems." },
  { title: "Education", text: "Schools and training providers, including admissions and information platforms." },
  { title: "Healthcare", text: "Pharmacy and care providers, with the compliance and privacy that implies." },
  { title: "Professional Services", text: "Accounting, consulting and services firms with document-heavy operations." },
] as const;

export const whoWeHelp = [
  { title: "Startups", text: "Getting a first version into production without building something that has to be thrown away at the second round of funding." },
  { title: "Growing businesses", text: "Adding engineering capacity, or the specific capability — usually AI or data — that a small team does not have and does not need permanently." },
  { title: "Established organizations", text: "Modernizing systems that still run the business, without a rewrite and without stopping the business to do it." },
] as const;

export const pillars = [
  { title: "AI", text: "Decisions and workflows, not demos" },
  { title: "Software", text: "Products built to stay maintainable" },
  { title: "Data", text: "Foundations you can trust and query" },
  { title: "Engineering", text: "Capacity that works as your team" },
] as const;
