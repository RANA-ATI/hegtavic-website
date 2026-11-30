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
  {
    title: "End-to-End Project Delivery",
    text: "From discovery and architecture to development and production.",
    fits: "A product or system you want taken from idea to production, with one accountable team.",
    href: "/partners",
  },
  {
    title: "Dedicated Engineering Teams",
    text: "Specialized professionals aligned with your business requirements.",
    fits: "Ongoing product work where continuity and domain knowledge matter.",
    href: "/expertise/dedicated-teams",
  },
  {
    title: "Technology Consulting",
    text: "Strategic guidance, AI readiness and solution architecture.",
    fits: "Deciding what to build, and how, before committing budget.",
    href: "/contact",
  },
] as const;

/** How contracts are structured — separate from what we deliver */
export const commercialModels = [
  { title: "Fixed-scope project delivery", text: "An agreed scope, timeline and price for a well-defined piece of work." },
  { title: "Time and material", text: "Pay for the time actually spent — the right fit when the scope will evolve as you learn." },
  { title: "Dedicated engineering teams", text: "A named team working only on your product, as an extension of your organization." },
  { title: "Staff augmentation", text: "Individual specialists — AI engineers, data scientists, developers — joining your existing team." },
  { title: "Technology consulting", text: "Strategic guidance, AI readiness assessments and solution architecture before you build." },
] as const;

export const engagement = [
  { title: "Small, senior teams", text: "We staff squads of two to four experienced engineers rather than large blended teams. Being explicitly small and senior sets the right expectation from the first conversation." },
  { title: "Continuity by design", text: "Rotation is what destroys the value of a long engagement. Handovers are planned with overlap, and an unplanned rotation is treated as our failure, not yours." },
  { title: "Overlapping working hours", text: "For North American engagements our engineers work afternoons and evenings Pakistan time — morning on the US East Coast. One named engineer is reachable in your working hours." },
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

/** The five strategic capability pillars (what we deliver) */
export const pillars = [
  {
    n: "01",
    title: "AI & Intelligent Automation",
    text: "Agentic AI, generative AI, AI voice agents, RAG, machine learning and intelligent business workflows.",
    outcome: "Automate operations and unlock new business opportunities.",
    href: "/expertise/generative-ai",
    icon: "generative-ai",
  },
  {
    n: "02",
    title: "Data Science & Engineering",
    text: "Predictive analytics, data pipelines, data platforms, business intelligence and advanced analytics.",
    outcome: "Transform data into actionable business intelligence.",
    href: "/expertise/data-engineering",
    icon: "data-engineering",
  },
  {
    n: "03",
    title: "Software & Product Engineering",
    text: "Custom software, SaaS platforms, web applications, API integrations and MVP development.",
    outcome: "Build reliable, scalable and market-ready digital products.",
    href: "/expertise/software-product-engineering",
    icon: "software-product-engineering",
  },
  {
    n: "04",
    title: "Cloud & MLOps",
    text: "Cloud architecture, AI model deployment, DevOps, CI/CD, monitoring and infrastructure optimization.",
    outcome: "Take intelligent solutions from experimentation to reliable production.",
    href: "/expertise/cloud-modernization",
    icon: "cloud-modernization",
  },
  {
    n: "05",
    title: "Dedicated Engineering Teams",
    text: "Specialized AI engineers, data scientists, software developers and dedicated offshore engineering teams.",
    outcome: "Access specialized technical talent and scale engineering capacity.",
    href: "/expertise/dedicated-teams",
    icon: "dedicated-teams",
  },
] as const;

/** Industry awards and recognition (badge images in /public/badges, shown without outbound links). */
export const awards = [
  { src: "/badges/clutch-top-computer-vision-pakistan-2024.webp", alt: "Clutch Top Computer Vision Company, Pakistan 2024", w: 222 },
  { src: "/badges/goodfirms-top-ai-company.webp", alt: "GoodFirms Top Artificial Intelligence Company", w: 280 },
  { src: "/badges/manifest-most-reviewed-ai-pakistan.webp", alt: "The Manifest Most Reviewed Artificial Intelligence Company, Pakistan", w: 164 },
  { src: "/badges/clutch-top-voice-speech-recognition-pakistan-2024.webp", alt: "Clutch Top Voice and Speech Recognition Company, Pakistan 2024", w: 222 },
  { src: "/badges/goodfirms-top-web-development-company.webp", alt: "GoodFirms Top Web Development Company", w: 280 },
  { src: "/badges/clutch-top-international-seo-pakistan-2024.webp", alt: "Clutch Top International SEO Company, Pakistan 2024", w: 222 },
  { src: "/badges/goodfirms-top-ux-ui-design-company.webp", alt: "GoodFirms Top UX/UI Designing Company", w: 280 },
  { src: "/badges/clutch-top-web-developers-legal-pakistan.webp", alt: "Clutch Top Web Developers, Legal, Pakistan", w: 222 },
  { src: "/badges/manifest-most-reviewed-seo-pakistan.webp", alt: "The Manifest Most Reviewed SEO Company, Pakistan", w: 164 },
  { src: "/badges/clutch-top-web-design-legal-pakistan.webp", alt: "Clutch Top Web Design Company, Legal, Pakistan", w: 222 },
  { src: "/badges/goodfirms-top-digital-marketing-company.webp", alt: "GoodFirms Top Digital Marketing Company", w: 280 },
  { src: "/badges/clutch-top-web-design-retail-pakistan.webp", alt: "Clutch Top Web Design Company, Retail, Pakistan", w: 222 },
  { src: "/badges/manifest-most-reviewed-graphic-design-pakistan.webp", alt: "The Manifest Most Reviewed Graphic Design Company, Pakistan", w: 164 },
  { src: "/badges/clutch-top-seo-consumer-products-pakistan.webp", alt: "Clutch Top SEO Company, Consumer Products & Services, Pakistan", w: 222 },
  { src: "/badges/clutch-top-seo-legal-pakistan.webp", alt: "Clutch Top SEO Company, Legal, Pakistan", w: 222 },
  { src: "/badges/clutch-top-digital-marketing-legal-pakistan.webp", alt: "Clutch Top Digital Marketing Company, Legal, Pakistan", w: 222 },
  { src: "/badges/clutch-top-social-media-marketing-retail-pakistan.webp", alt: "Clutch Top Social Media Marketing Company, Retail, Pakistan", w: 222 },
] as const;

/** Verifiable headline facts for the home page. */
export const facts = [
  { value: "17", label: "Industry awards" },
  { value: "5.0", label: "Average client review rating" },
  { value: "3", label: "Offices: Pakistan, Australia, United Kingdom" },
  { value: "5", label: "Strategic capability pillars" },
] as const;

/** Client logos for the "Trusted by" strip (in /public/clients). */
export const clientLogos = [
  { name: "Esprala Drinks", src: "/clients/esprala.webp", w: 75, h: 75, cls: "h-12" },
  { name: "Al Shalal Pure Drinking Water", src: "/clients/al-shalal.webp", w: 178, h: 160, cls: "h-14" },
  { name: "Accounts4All", src: "/clients/accounts4all.webp", w: 616, h: 160, cls: "h-9" },
  { name: "SWS IT Services", src: "/clients/sws-it-services.webp", w: 448, h: 160, cls: "h-9" },
  { name: "Stars Valley School System", src: "/clients/stars-valley-school-system.webp", w: 188, h: 160, cls: "h-14" },
  { name: "Diamond Hand Car Wash", src: "/clients/diamond-hand-car-wash.webp", w: 287, h: 160, cls: "h-11" },
  { name: "CarePlus Pharmacy", src: "/clients/careplus-pharmacy.webp", w: 196, h: 160, cls: "h-14" },
] as const;
