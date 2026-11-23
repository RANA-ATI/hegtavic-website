export type Expertise = {
  slug: string;
  name: string;
  /** Mega-menu line */
  menu: string;
  /** Card copy on home & /expertise */
  card: string;
  /** Page intro under the H1 */
  intro: string;
  stack: string[];
  /** Heading above the "What we deliver" list */
  delivers: string;
  items: { title: string; text: string }[];
  approach: { title: string; text: string }[];
  related: string[];
  /** SEO */
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  faqs: { q: string; a: string }[];
  /** core = numbered capability grid; also = "Also delivered" */
  tier: "core" | "also";
  /** Home page capability band */
  home?: { eyebrow: string; heading: string; stack: string[]; ground: "light" | "dark" | "sunken"; diagram?: "genai"; reverse?: boolean };
};

export const expertise: Expertise[] = [
  {
    slug: "ai-machine-learning",
    tier: "core",
    name: "AI & Machine Learning",
    menu: "Machine learning, NLP, computer vision and predictive systems.",
    card: "Turn data into intelligence with machine learning, deep learning, NLP, computer vision and predictive analytics.",
    intro:
      "Most machine learning work fails on the way to production, not in the notebook. We build models that are evaluated honestly, deployed properly and monitored once they are live.",
    stack: ["Python", "PyTorch", "scikit-learn", "ONNX", "FastAPI", "Docker", "MLflow"],
    delivers: "Turn data into intelligence with machine learning, deep learning, NLP, computer vision and predictive analytics.",
    items: [
      { title: "Predictive models", text: "Forecasting, classification, scoring and ranking against your own historical data — with a baseline you can compare to." },
      { title: "Natural language processing", text: "Extraction, classification and summarisation over documents, transcripts, tickets and correspondence." },
      { title: "Computer vision", text: "Detection, recognition and quality inspection, including models exported to run at the edge." },
      { title: "Evaluation harnesses", text: "A held-out set, an agreement metric and a regression gate — so a model change cannot quietly make things worse." },
    ],
    approach: [
      { title: "A baseline before a model", text: "The first deliverable is the simplest thing that could work and a number to beat. It is common for that baseline to be good enough, and knowing so early saves the budget for the problems that genuinely need a model." },
      { title: "Evaluation is the deliverable", text: "A model without a held-out set and a defined success metric cannot be improved or defended. We build the evaluation harness first and treat accuracy regressions as build failures, not as discoveries made in production." },
      { title: "Built to be deployed", text: "Inference behind a versioned API, reproducible training, monitored drift. A model that only runs on the researcher’s machine has not been delivered." },
    ],
    related: ["generative-ai", "software-product-engineering", "data-engineering"],
    seoTitle: "AI & Machine Learning Development Services",
    seoDescription:
      "Machine learning that reaches production: predictive models, NLP, computer vision and evaluation harnesses, deployed behind versioned APIs and monitored.",
    keywords: ["machine learning development", "AI development company", "computer vision", "NLP", "predictive analytics", "MLOps"],
    faqs: [
      { q: "Do we need a lot of data to start a machine learning project?", a: "Not always. We start by measuring a simple baseline on the data you already have. Pre-trained models and transfer learning often need far less labelled data than training from scratch, and sometimes the baseline is good enough on its own." },
      { q: "How do you know a model is actually working?", a: "We build an evaluation harness first: a held-out set from your data, a defined success metric and a regression gate. Every model change is re-scored against it, so quality is measured rather than assumed." },
      { q: "Who owns the models and code?", a: "You do. Code, trained models and pipelines live in your repository and run on your infrastructure, documented to be handed over." },
    ],
    home: { eyebrow: "AI", heading: "Turn Data Into Intelligence", stack: ["Python", "PyTorch", "scikit-learn", "ONNX", "FastAPI", "Docker"], ground: "light" },
  },
  {
    slug: "generative-ai",
    tier: "core",
    name: "Generative AI & Intelligent Automation",
    menu: "LLMs, RAG, AI agents, document intelligence and workflow automation.",
    card: "Build intelligent applications with LLMs, RAG, AI assistants, agents, document intelligence and workflow automation.",
    intro:
      "Language models are easy to demonstrate and hard to put into production. The difference is almost entirely in grounding, evaluation and knowing where a human still belongs in the loop.",
    stack: ["Python", "LLM APIs", "RAG", "pgvector", "LangGraph", "FastAPI", "TypeScript"],
    delivers: "Build intelligent applications with LLMs, RAG, AI assistants, agents, document intelligence and workflow automation.",
    items: [
      { title: "Retrieval-augmented generation", text: "Answers grounded in your own documents and data, with citations back to the source rather than plausible-sounding invention." },
      { title: "AI assistants and agents", text: "Tool-using systems that read, retrieve and act inside your existing software, with explicit limits on what they may do unsupervised." },
      { title: "Document intelligence", text: "Classification, extraction and routing across PDFs, scans, email and transcripts, normalised into structured records." },
      { title: "Workflow automation", text: "The repetitive judgement work between systems — triage, routing, summarising, drafting — with review where the cost of being wrong is high." },
    ],
    approach: [
      { title: "Grounded, and able to show its work", text: "Every factual claim a system makes should point at the source it came from. Citation is not a feature we add for polish; it is what makes an answer checkable, and it is usually what gets a system approved internally." },
      { title: "A human stays where it matters", text: "We set an explicit confidence threshold above which nothing proceeds without review, and record every override. Those overrides become the evaluation set, so the system improves from real disagreements." },
      { title: "Evaluated on your data, not a benchmark", text: "Public benchmarks say little about your documents. We build a held-out set from your material and re-score it on every deployment, so a prompt or model change that degrades quality fails before release." },
      { title: "Cost and latency are design constraints", text: "Token cost, context strategy and caching are decided early, because they determine whether a working prototype is affordable at your actual volume." },
    ],
    related: ["ai-machine-learning", "software-product-engineering", "data-engineering"],
    seoTitle: "Generative AI, LLM & Intelligent Automation Services",
    seoDescription:
      "Generative AI for production: RAG with citations, AI agents, document intelligence and workflow automation, evaluated on your data with humans in the loop.",
    keywords: ["generative AI development", "LLM application development", "RAG", "AI agents", "document intelligence", "workflow automation", "n8n automation"],
    faqs: [
      { q: "Which language model should we use?", a: "It depends on your accuracy, latency, privacy and cost requirements. We evaluate candidate models on a held-out set built from your own material and recommend the smallest one that meets the bar. The architecture stays model-agnostic, so you can switch later." },
      { q: "How do you stop an AI system from making things up?", a: "Answers are grounded in your documents through retrieval and cite their sources. Anything below an explicit confidence threshold goes to a person, and every override is recorded and fed back into evaluation." },
      { q: "Will our data be used to train public models?", a: "No. We use API and deployment options that do not train on your data, and we can run models inside your own cloud account when data must not leave your environment." },
    ],
    home: { eyebrow: "Generative AI", heading: "Build With Generative AI", stack: ["Python", "LLM APIs", "RAG", "pgvector", "LangGraph", "FastAPI"], ground: "dark", diagram: "genai", reverse: true },
  },
  {
    slug: "software-product-engineering",
    tier: "core",
    name: "Software & Product Engineering",
    menu: "Web applications, SaaS platforms, APIs and custom software.",
    card: "Scalable digital products, web applications, SaaS platforms, APIs and custom software built around your requirements.",
    intro:
      "Software that has to keep working for years is a different discipline from software that has to demo well. We build for the second year, not the first sprint.",
    stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL", "Redis", "Docker"],
    delivers: "Scalable digital products, web applications, SaaS platforms, APIs and custom software built around your requirements.",
    items: [
      { title: "Web applications and SaaS platforms", text: "Multi-tenant products with the parts that are genuinely hard done properly: authentication, permissions, billing and audit." },
      { title: "APIs and integrations", text: "Versioned, documented interfaces, and the unglamorous work of talking to systems that were not designed to be talked to." },
      { title: "Custom internal software", text: "The operational tools a business runs on, built around how the work is actually done rather than how a generic product assumes it is." },
      { title: "Full-stack engineering", text: "From considered interfaces to the services behind them, on architectures chosen for the problem rather than for fashion." },
    ],
    approach: [
      { title: "Boring architecture on purpose", text: "A relational database and a well-structured monolith carry most products a long way. We introduce complexity when there is a specific reason, and we can name the reason." },
      { title: "Tests where they earn their keep", text: "Heavy coverage on money, permissions and data integrity; light coverage on presentation. Coverage percentage is a poor target — what matters is whether the paths that would be expensive to get wrong are protected." },
      { title: "Deployable from the first week", text: "CI, environments and a release path exist before features accumulate. Teams that cannot deploy safely stop shipping, and recovering from that costs more than doing it at the start." },
    ],
    related: ["ai-machine-learning", "generative-ai", "data-engineering"],
    seoTitle: "Custom Software, SaaS & Product Engineering",
    seoDescription:
      "Custom software and SaaS engineering: web apps, multi-tenant platforms, APIs and internal tools in TypeScript, React, Next.js, Node.js and Python.",
    keywords: ["custom software development", "SaaS development", "web application development", "API development", "Next.js development"],
    faqs: [
      { q: "Can you work with our existing systems?", a: "Yes. A large part of the work is integration: versioned APIs, and reliable connectors to systems that were never designed to be talked to, including platforms with no API at all." },
      { q: "Do we own the code?", a: "Yes. Code lives in your repository and runs on your accounts from the first week, with documentation written to be handed over." },
      { q: "How quickly can we see working software?", a: "CI, environments and a release path are set up in the first week, so you see deployed, working software early and continuously rather than at the end." },
    ],
    home: { eyebrow: "Software", heading: "Build Digital Products That Scale", stack: ["TypeScript", "React", "Next.js", "Node.js", "Python", "PostgreSQL"], ground: "light" },
  },
  {
    slug: "data-engineering",
    tier: "core",
    name: "Data Engineering & Analytics",
    menu: "Pipelines, warehouses and analytics that decisions can rest on.",
    card: "Reliable data foundations, pipelines, analytics and dashboards that help businesses make better decisions.",
    intro:
      "Analytics is only worth as much as the pipeline underneath it. Most reporting problems are not dashboard problems.",
    stack: ["Python", "dbt", "PostgreSQL", "Airflow", "Dagster", "Snowflake", "BigQuery"],
    delivers: "Reliable data foundations, pipelines, analytics and dashboards that help businesses make better decisions.",
    items: [
      { title: "Pipelines and ingestion", text: "Scheduled and event-driven movement of data between systems, with alerting that names what failed instead of failing silently." },
      { title: "Warehouse modelling", text: "Layered, tested and documented models, so a number on a dashboard can be traced back to where it came from." },
      { title: "Legacy migration", text: "Replacing undocumented reporting systems by running old and new side by side until they agree, and investigating every disagreement." },
      { title: "Dashboards and reporting", text: "Reporting built around the decisions it supports, rather than every metric that happens to be available." },
    ],
    approach: [
      { title: "Reconciliation is the deliverable", text: "When replacing a system nobody fully understands, the parallel-run period is where the value is. It is where genuine long-standing errors surface, and we quote for it rather than treating it as overhead." },
      { title: "Tested like software", text: "Data models get tests, version control and lineage. A pipeline without tests is a report nobody can defend when a number looks wrong." },
      { title: "Failures are loud", text: "A partial failure that silently publishes incomplete data is worse than an outage, because the numbers still look plausible. Runs alert, and they refuse to publish partial results." },
    ],
    related: ["ai-machine-learning", "generative-ai", "software-product-engineering"],
    seoTitle: "Data Engineering & Analytics Services",
    seoDescription:
      "Data engineering and analytics: pipelines, dbt warehouse modelling on Snowflake and BigQuery, legacy reporting migration and dashboards you can trust.",
    keywords: ["data engineering services", "data pipelines", "data warehouse", "dbt", "analytics engineering", "dashboards"],
    faqs: [
      { q: "We already have dashboards. Why would we need data engineering?", a: "If teams argue about numbers, or reports break when a source system changes, the problem is the pipeline rather than the dashboard. We fix the foundations so every figure can be traced back to its source." },
      { q: "How do you migrate a legacy reporting system safely?", a: "We run the old and new systems side by side until they agree, and investigate every disagreement. That parallel run is where long-standing errors surface, so we plan and quote for it explicitly." },
    ],
  },
  {
    slug: "cloud-modernization",
    tier: "core",
    name: "Cloud & Modernization",
    menu: "Modernising existing systems for scale, reliability and maintainability.",
    card: "Modernize existing applications and infrastructure to improve scalability, reliability and maintainability.",
    intro:
      "Most systems that need modernising do not need rewriting. They need to become deployable, observable and safe to change.",
    stack: ["Docker", "Kubernetes", "Terraform", "AWS", "GCP", "GitHub Actions", "OpenTelemetry"],
    delivers: "Modernize existing applications and infrastructure to improve scalability, reliability and maintainability.",
    items: [
      { title: "Observability first", text: "Error tracking, structured logging and alerting, so incidents are diagnosed from data rather than from customer emails." },
      { title: "Deployment and CI", text: "A pipeline, environments and a release path that make deploying an ordinary weekday activity rather than a Friday-night event." },
      { title: "Infrastructure migration", text: "Moving between hosts or into containers once deploys are boring enough to make it safe, with cost as an explicit goal." },
      { title: "Incremental refactoring", text: "Strangling problem areas behind stable interfaces, without a feature freeze and without a rewrite nobody can afford." },
    ],
    approach: [
      { title: "Measure before fixing", text: "Fixing the incidents that hurt most recently is the wrong order. Observability comes first, because the real distribution of failures is rarely what anyone guessed." },
      { title: "No rewrite unless it is genuinely warranted", text: "A working system that makes money is an asset. Rewrites are the most expensive available answer and are rarely the right one; we will say so plainly when we think so." },
      { title: "Capability, not dependency", text: "The point is that your team can maintain what we leave behind. We pair rather than work in isolation, and the engagement is designed to end." },
    ],
    related: ["ai-machine-learning", "generative-ai", "software-product-engineering"],
    seoTitle: "Cloud Modernization & DevOps Services",
    seoDescription:
      "Cloud modernization and DevOps: observability, CI/CD, containers, Terraform and incremental refactoring that make existing systems safe to change.",
    keywords: ["cloud modernization", "DevOps services", "legacy application modernization", "CI/CD", "Kubernetes", "Terraform"],
    faqs: [
      { q: "Do we need to rewrite our system to modernise it?", a: "Rarely. Most systems need to become deployable, observable and safe to change. We modernise incrementally behind stable interfaces, without a feature freeze." },
      { q: "Where do you start?", a: "With observability. Error tracking, structured logging and alerting show where the real failures are, which is rarely where anyone guessed." },
    ],
  },
  {
    slug: "dedicated-teams",
    tier: "core",
    name: "Dedicated Engineering Teams",
    menu: "Skilled engineers working as an extension of your team.",
    card: "Extend your capacity with AI/ML, software, backend, frontend and data engineers working as part of your team.",
    intro:
      "The failure mode of outsourced engineering is a team that never develops any real understanding of the product, so every task has to be specified to a depth that makes delegation pointless. Continuity is the whole answer.",
    stack: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL", "AWS", "Docker"],
    delivers: "Extend your capacity with AI/ML, software, backend, frontend and data engineers working as part of your team.",
    items: [
      { title: "A dedicated team", text: "Named engineers working only on your product, in your standups, on your board — not a pool of interchangeable capacity." },
      { title: "Individual augmentation", text: "One or two senior engineers into an existing team, working inside your process rather than alongside it." },
      { title: "Specialist capability", text: "A specific skill your team does not have and does not need permanently — usually AI/ML or data engineering." },
    ],
    approach: [
      { title: "Small and senior, deliberately", text: "We staff squads of two to four experienced engineers. We are a small team and we say so: a buyer who discovers that after signing is right to be annoyed, and being explicitly small and senior is a stronger position than a vague claim to scale." },
      { title: "Continuity over headcount", text: "Rotation is the thing that destroys the value of a long engagement. We plan handovers with overlap and treat an unplanned rotation as a failure on our side." },
      { title: "Working hours that overlap yours", text: "For North American engagements our engineers work afternoons and evenings Pakistan time, which is morning on the US East Coast. Every engagement has one named engineer reachable in your working hours and a written handover waiting when you start." },
    ],
    related: ["ai-machine-learning", "generative-ai", "software-product-engineering"],
    seoTitle: "Hire Dedicated Developers & Engineering Teams",
    seoDescription:
      "Hire dedicated developers: small, senior squads of AI/ML, full-stack and data engineers who work inside your process, with overlapping hours.",
    keywords: ["dedicated development team", "hire dedicated developers", "staff augmentation", "offshore engineering team", "AI engineers"],
    faqs: [
      { q: "How big are your teams?", a: "Deliberately small: squads of two to four experienced engineers, or one or two senior engineers added to your existing team." },
      { q: "Will the team overlap with our working hours?", a: "Yes. For North American engagements our engineers work afternoons and evenings Pakistan time, which is morning on the US East Coast, and one named engineer is reachable in your working hours." },
      { q: "What happens if an engineer leaves the engagement?", a: "Continuity is the point of a dedicated team. Handovers are planned with overlap, and an unplanned rotation is treated as a failure on our side." },
    ],
    home: { eyebrow: "Teams", heading: "Extend Your Engineering Team", stack: ["TypeScript", "React", "Node.js", "Python", "PostgreSQL", "AWS"], ground: "sunken", reverse: true },
  },
  {
    slug: "digital-platforms",
    tier: "also",
    name: "Digital & E-Commerce Platforms",
    menu: "Business websites, e-commerce and content platforms.",
    card: "Business websites, e-commerce and content-driven platforms built on the right technology for your needs.",
    intro:
      "Content and commerce platforms engineered with the same standards as the rest of our work: fast, accessible, measurable and maintainable by the people who own them.",
    stack: ["Next.js", "TypeScript", "Headless CMS", "PostgreSQL", "Vercel"],
    delivers: "Business websites, e-commerce and content-driven platforms built on the right technology for your needs.",
    items: [
      { title: "Content platforms", text: "Editorial and marketing sites with a CMS the marketing team can actually use, statically delivered for speed." },
      { title: "E-commerce", text: "Storefronts and checkout flows, including integration with existing inventory, payment and fulfilment systems." },
      { title: "Performance and accessibility", text: "Core Web Vitals and WCAG conformance treated as budgets that fail a build, not as a report delivered afterwards." },
    ],
    approach: [
      { title: "Static where possible", text: "Pre-rendered pages are faster, cheaper and have far less to attack than a CMS answering every request. Dynamic behaviour is added where it is genuinely needed." },
      { title: "Owned by the client", text: "Code in your repository, hosting on your account, CMS access held by you. Handover is the default rather than a negotiation." },
    ],
    related: ["software-product-engineering", "mobile-app-development", "seo-digital-marketing"],
    seoTitle: "Web Development & E-Commerce Platforms",
    seoDescription:
      "Web development and e-commerce on Next.js and headless CMS: fast, accessible websites and storefronts with Core Web Vitals and WCAG as build budgets.",
    keywords: ["web development company", "e-commerce development", "Next.js website", "headless CMS", "business website development"],
    faqs: [
      { q: "Which platform should our website use?", a: "For most businesses, a statically delivered Next.js site with a headless CMS gives the best speed, security and search performance. For simpler stores or sites, Shopify or WordPress can be the more cost-effective choice, and we will say so." },
      { q: "Will the site be fast and search-friendly?", a: "Yes. Core Web Vitals and WCAG accessibility are treated as build budgets, and every page ships with structured data, metadata and a sitemap." },
    ],
  },
  {
    slug: "mobile-app-development",
    tier: "also",
    name: "Mobile App Development",
    menu: "iOS, Android and cross-platform apps.",
    card: "iOS, Android and cross-platform apps built to the same standards as the rest of our work.",
    intro:
      "A mobile app is judged in the first thirty seconds and maintained for years. We build apps that feel native, survive poor connections and can be released safely every week.",
    stack: ["React Native", "Flutter", "Swift", "Kotlin", "Expo", "TypeScript", "Firebase"],
    delivers: "iOS, Android and cross-platform apps, from first release to the store and beyond.",
    items: [
      { title: "Cross-platform apps", text: "React Native or Flutter where one codebase serving iOS and Android is the right trade-off — which it usually is." },
      { title: "Native iOS and Android", text: "Swift and Kotlin where the product depends on hardware, performance or platform-specific behaviour." },
      { title: "Backends and APIs for apps", text: "Authentication, sync, notifications and the services behind them, designed for flaky networks rather than office Wi-Fi." },
      { title: "Store release and maintenance", text: "App Store and Google Play submission, staged rollouts, crash reporting and the upgrades every OS release brings." },
    ],
    approach: [
      { title: "Cross-platform unless there is a reason", text: "One codebase is cheaper to build and maintain. We recommend native only when a specific requirement justifies it, and we name the requirement." },
      { title: "Offline is a requirement, not an edge case", text: "Apps are used on trains and in basements. Local state, retries and conflict handling are designed in from the start." },
      { title: "Releases are routine", text: "Automated builds, staged rollouts and crash monitoring make shipping an update an ordinary event, not a risk." },
    ],
    related: ["software-product-engineering", "digital-platforms", "ai-machine-learning"],
    seoTitle: "Mobile App Development: iOS, Android & Cross-Platform",
    seoDescription:
      "Mobile app development for iOS and Android with React Native, Flutter, Swift and Kotlin: offline-ready apps, APIs and App Store and Google Play release.",
    keywords: ["mobile app development company", "iOS app development", "Android app development", "React Native development", "Flutter development"],
    faqs: [
      { q: "Should we build native or cross-platform?", a: "Cross-platform with React Native or Flutter suits most products: one codebase, faster delivery, lower maintenance. Native Swift or Kotlin is worth it when the app depends on hardware, heavy graphics or platform-specific behaviour." },
      { q: "Do you handle App Store and Google Play submission?", a: "Yes, including store listings, review requirements, staged rollouts and crash monitoring after release." },
    ],
  },
  {
    slug: "ui-ux-design",
    tier: "also",
    name: "UI/UX & Product Design",
    menu: "Research, interface design and design systems.",
    card: "Research-led interface design and design systems for web and mobile products.",
    intro:
      "Good interface design is mostly the removal of decisions a user should not have to make. We design with the people who will use the product and the engineers who will build it.",
    stack: ["Figma", "FigJam", "Storybook", "Framer", "Maze"],
    delivers: "Research-led interface design for web and mobile products, handed over in a form engineers can build from.",
    items: [
      { title: "Research and discovery", text: "Interviews, analytics and usability testing that show where people actually struggle, before anything is redrawn." },
      { title: "Interface design", text: "Flows, wireframes and high-fidelity interfaces for web and mobile, prototyped and tested before they are built." },
      { title: "Design systems", text: "Tokens and components shared between design and code, so the product stays consistent as it grows." },
      { title: "Accessibility", text: "Contrast, keyboard navigation and screen-reader support designed in, measured against WCAG." },
    ],
    approach: [
      { title: "Evidence before pixels", text: "Redesigns start with what users do, not with what looks dated. The brief is the problem, not the mood board." },
      { title: "Designed to be built", text: "Designers work alongside engineers, so what is approved is what ships." },
    ],
    related: ["digital-platforms", "mobile-app-development", "software-product-engineering"],
    seoTitle: "UI/UX Design & Product Design Services",
    seoDescription:
      "UI/UX and product design: user research, interface design for web and mobile, design systems and accessibility, designed alongside the engineers who build it.",
    keywords: ["UI/UX design company", "product design", "design system", "UX research", "web app design"],
    faqs: [
      { q: "Can you redesign an existing product without disrupting users?", a: "Yes. We start with research and usability testing on the current product, then improve it in stages so existing users are never asked to relearn everything at once." },
    ],
  },
  {
    slug: "seo-digital-marketing",
    tier: "also",
    name: "SEO & Search Visibility",
    menu: "Technical, international and local SEO.",
    card: "Technical, international and local SEO that turns search visibility into enquiries.",
    intro:
      "Search visibility is mostly an engineering problem: a site that loads fast, is easy to crawl and says clearly what it offers. Content and links work far better on top of that foundation.",
    stack: ["Search Console", "GA4", "Ahrefs", "Semrush", "Screaming Frog", "Schema.org"],
    delivers: "Technical, international and local SEO, measured in enquiries and orders rather than rankings alone.",
    items: [
      { title: "Technical SEO", text: "Crawlability, Core Web Vitals, structured data and site architecture — the foundation everything else depends on." },
      { title: "International and local SEO", text: "Multi-country and multi-language targeting, and local visibility for businesses that sell in a specific place." },
      { title: "Content strategy", text: "Pages written for the questions buyers actually search for, not for keyword density." },
      { title: "Visibility in AI answers", text: "Clear, structured, citable content that answer engines and AI assistants can quote." },
    ],
    approach: [
      { title: "Foundations first", text: "Technical problems are fixed before money is spent on content or links, because they cap the return on both." },
      { title: "Measured in enquiries", text: "Rankings are a means. Reporting ties visibility to the enquiries and orders it produces." },
    ],
    related: ["digital-platforms", "ui-ux-design", "software-product-engineering"],
    seoTitle: "SEO Services: Technical, International & Local SEO",
    seoDescription:
      "Technical, international and local SEO: Core Web Vitals, structured data, content and visibility in AI answers — measured in enquiries, not just rankings.",
    keywords: ["SEO services", "technical SEO", "international SEO", "local SEO", "SEO agency"],
    faqs: [
      { q: "How long does SEO take to work?", a: "Technical fixes can show results within weeks; content and authority typically take three to six months to compound. Anyone promising guaranteed first-page rankings is promising something they do not control." },
      { q: "What results have you achieved?", a: "For Al Shalal Pure Drinking Water, organic rankings on the first page of Google for main keywords led to regular enquiries and orders, as the client described in their verified Clutch review." },
    ],
  },
];

export const coreExpertise = expertise.filter((e) => e.tier === "core");
export const alsoExpertise = expertise.filter((e) => e.tier === "also");
export const getExpertise = (slug: string) => expertise.find((e) => e.slug === slug);
