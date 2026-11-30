export type CaseStudy = {
  slug: string;
  industry: string;
  title: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  facts: { label: string; value: string }[];
  stack: string[];
  problem: string[];
  constraint: string[];
  built: { title: string; text: string }[];
  outcomes: { columns: string[]; rows: string[][]; note?: string };
  differently: string[];
  expertise: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "events-platform-automation",
    industry: "Events & Ticketing",
    title: "Six internal systems for an events platform, orchestrated end to end",
    summary:
      "A long-running engagement building internal automation across news aggregation, event data synchronisation, a customer support assistant and vector-based catalogue checks — with a dry-run mode on every destructive operation.",
    seoTitle: "Case Study: AI Automation for a Dubai Events Platform",
    seoDescription:
      "Six internal systems and 14 production n8n workflows for a Dubai events platform, with vector catalogue checks, a support assistant and dry runs on every write.",
    facts: [
      { label: "Client", value: "A Dubai-based events and ticketing platform" },
      { label: "Industry", value: "Events & Ticketing" },
      { label: "Region", value: "Dubai, UAE" },
      { label: "Engagement", value: "Ongoing retainer" },
      { label: "Duration", value: "12 months, ongoing" },
      { label: "Team", value: "1 engineer, embedded with the client’s internal team" },
    ],
    stack: ["n8n", "Python", "OpenAI", "Vector search", "Slack API", "Google Workspace", "Docker"],
    problem: [
      "The platform ran a growing number of internal processes by hand: aggregating news and social content, reconciling event records between systems, answering repetitive customer questions, and checking whether listings were genuinely exclusive.",
      "Each was individually small and collectively enormous. None justified a dedicated product team, and every one that stayed manual quietly capped how fast the company could add events.",
    ],
    constraint: [
      "These systems write to live catalogue and event data. A bad sync does not fail loudly — it silently corrupts records the commercial team then works from, and nobody notices for days.",
      "So the interesting constraint was not building the automations. It was making them safe to run repeatedly against production data, by someone who was not their author.",
    ],
    built: [
      { title: "Orchestration in n8n", text: "Fourteen workflows covering content aggregation, event synchronisation, batched pushes and scheduled cleanups — so the client’s own team can see and adjust a pipeline without reading code." },
      { title: "A dry run for every destructive operation", text: "Cleanup, delete-sync and vector updates each ship as a matched pair: a dry run that reports exactly what would change, and the operation itself. Nothing that can destroy data runs without a preview first." },
      { title: "Vector-based catalogue checks", text: "Embedding-backed comparison to establish whether a listing is genuinely exclusive, replacing an exact-match check that missed anything phrased differently." },
      { title: "A support assistant on the channel customers actually use", text: "Handles repetitive inbound questions on social, and escalates to a person rather than guessing when confidence is low." },
      { title: "Tested where this class of system fails", text: "Automated tests cover fuzzy matching, normalisation of model output and trigger conditions — the three places this kind of pipeline fails silently rather than loudly." },
    ],
    outcomes: {
      columns: ["Measure", "Before", "After"],
      rows: [
        ["Internal systems delivered", "—", "6"],
        ["Automation workflows in production", "—", "14"],
        ["Destructive operations with a dry-run mode", "—", "100%"],
        ["Engineering hours delivered", "—", "225+"],
        ["Engagement length", "Single workflow", "12 months, ongoing"],
      ],
      note: "The relationship has run continuously for over a year and expanded from one workflow to six internal systems. That expansion is the outcome: the client extended the scope repeatedly rather than replacing it.",
    },
    differently: [
      "The dry-run pattern was not in the original scope. It was added after a sync did something unexpected in staging, and it is the single change that made the rest of the work safe to hand over.",
      "It should have been there from the first workflow. On anything that writes to live data we now build the preview before the operation, not after it.",
    ],
    expertise: ["generative-ai", "dedicated-teams"],
  },
  {
    slug: "tender-to-vacancy-pipeline",
    industry: "Recruitment",
    title: "Turning public tender documents into publishable vacancies",
    summary:
      "An automation that signs in to a Dutch public procurement portal, reads a municipal tender and rewrites it as a ready-to-review Dutch vacancy post.",
    seoTitle: "Case Study: Turning Tenders into Vacancies with LLMs",
    seoDescription:
      "An LLM pipeline with Python, Playwright and Claude that turns Dutch public tenders into candidate-ready vacancy drafts in one command, with human review.",
    facts: [
      { label: "Client", value: "A Netherlands recruitment firm" },
      { label: "Industry", value: "Recruitment" },
      { label: "Region", value: "Netherlands" },
      { label: "Engagement", value: "Project-based" },
      { label: "Duration", value: "Delivered" },
      { label: "Team", value: "1 engineer" },
    ],
    stack: ["Python", "Playwright", "Claude", "HTML"],
    problem: [
      "Dutch public-sector staffing opportunities are published as tenders on a procurement portal: long, formal, and structured for compliance rather than for candidates.",
      "Turning one into a vacancy post a person would actually read was manual work, done repeatedly, in a second language, under time pressure — the deadline is the same for every firm that saw the same tender.",
    ],
    constraint: [
      "The output is published in Dutch to candidates, so a fluent-sounding mistranslation is worse than no automation at all.",
      "The portal offers no API and requires an authenticated session, so retrieval had to work through the same interface a person uses.",
    ],
    built: [
      { title: "Authenticated retrieval", text: "A browser session signs in and reaches a specific tender by reference, handling the portal’s own navigation rather than depending on an API that does not exist." },
      { title: "Structured extraction before generation", text: "The tender is reduced to the fields a vacancy actually needs — role, scope, requirements, dates — before any generation happens, so the model rewrites known values instead of interpreting a wall of text." },
      { title: "Generation into candidate-facing Dutch", text: "The extracted content is rewritten as a vacancy post in Dutch, in the register a candidate expects rather than the register a procurement document is written in." },
      { title: "A preview a human signs off", text: "Output is written as a standalone HTML file for review before anything is published. The pipeline stops where a person should be making the decision." },
    ],
    outcomes: {
      columns: ["Measure", "Before", "After"],
      rows: [
        ["Producing a draft", "Read, extract, translate, format by hand", "One command"],
        ["Human review before publication", "—", "Always required"],
        ["Output", "—", "Dutch, candidate-facing register"],
      ],
      note: "The pipeline deliberately stops at a reviewable draft. Publishing straight to candidates was possible and was not built — the value is in removing the mechanical work, not the judgement.",
    },
    differently: [
      "The first version passed the whole tender to the model and asked for a vacancy. It produced fluent output that quietly dropped requirements buried in the middle of the document.",
      "Extracting to a structured shape first, then generating from that, took longer to build and is the reason the output can be trusted.",
    ],
    expertise: ["generative-ai", "software-product-engineering"],
  },
  {
    slug: "resilient-price-monitoring",
    industry: "Travel",
    title: "Seven data sources that keep working when they would rather not be read",
    summary:
      "Continuous price monitoring across seven sources — two APIs and five sites that actively resist automated reading — consolidated into one comparable view.",
    seoTitle: "Case Study: Price Monitoring Across Seven Sources",
    seoDescription:
      "Continuous travel price monitoring across seven sources — two APIs, five that resist automation — with rotation, backoff and merge rules into one view.",
    facts: [
      { label: "Client", value: "A travel client" },
      { label: "Industry", value: "Travel" },
      { label: "Region", value: "International" },
      { label: "Engagement", value: "Project-based" },
      { label: "Duration", value: "Delivered" },
      { label: "Team", value: "1 engineer" },
    ],
    stack: ["Python", "Playwright", "Amadeus API", "Google Sheets API", "Docker"],
    problem: [
      "Prices for the same route differ across booking sites and move constantly. Comparing them by hand means checking seven places repeatedly and still missing the window.",
      "Two of the seven offer an API. The other five do not, and are built to discourage exactly this.",
    ],
    constraint: [
      "Anything that hammers a booking site is blocked within hours, and a blocked source is not a degraded feature — it is a silently missing input that makes every comparison wrong.",
      "So the design problem was never extraction. It was running indefinitely without becoming unwelcome.",
    ],
    built: [
      { title: "API first, always", text: "Where an official API exists it is used. Scraping is the fallback for sources that offer nothing, never the default approach." },
      { title: "One source per cycle, on a jittered interval", text: "Sources are rotated rather than polled together, with randomised gaps and automatic backoff when a site pushes back. The system is deliberately slower than it could be." },
      { title: "Interception before parsing", text: "Where a site loads its own data over the network, that response is read directly, with DOM parsing as the fallback — fewer assumptions about markup that changes weekly." },
      { title: "Explicit merge rules", text: "A result with the same booking link and price is skipped; the same link at a new price updates in place. Without this the output becomes thousands of near-duplicate rows within days." },
      { title: "Delivered where the client already works", text: "Results land in Google Sheets — one tab per source plus a combined view of the cheapest across all of them. No new tool for anyone to learn." },
    ],
    outcomes: {
      columns: ["Measure", "After"],
      rows: [
        ["Sources monitored", "7"],
        ["Sources offering an official API", "2 of 7"],
        ["Consolidated view", "Top 30 across all sources"],
        ["Deployment", "Dockerised, runs unattended"],
      ],
    },
    differently: [
      "The first version polled every source on a fixed schedule and was blocked by two of them inside a day.",
      "Rotation, jitter and backoff made each cycle slower and are the reason it still runs. On this kind of work the constraint is not how fast you can read a page once.",
    ],
    expertise: ["data-engineering", "software-product-engineering"],
  },
  {
    slug: "physiological-monitoring-interface",
    industry: "Healthcare & Training",
    title: "A real-time physiological monitoring interface in the browser",
    summary:
      "A browser-based instrument interface rendering live breathing, skin-conductance and pulse traces on a rolling buffer, with interactive markers and operator controls.",
    seoTitle: "Case Study: Real-Time Monitoring in the Browser",
    seoDescription:
      "A browser-based physiological monitoring interface in Next.js, React and Canvas: three live signal channels on a 60-second rolling buffer, no hardware.",
    facts: [
      { label: "Client", value: "A medical training client" },
      { label: "Industry", value: "Healthcare & Training" },
      { label: "Region", value: "International" },
      { label: "Engagement", value: "Project-based" },
      { label: "Duration", value: "Delivered" },
      { label: "Team", value: "1 engineer" },
    ],
    stack: ["Next.js", "React", "TypeScript", "Canvas", "Zustand", "Framer Motion"],
    problem: [
      "Physiological monitoring interfaces are normally tied to hardware, which makes them awkward to use for training, demonstration or interface development.",
      "The requirement was an instrument that behaves like the real thing in a browser — continuous, responsive, and convincing to someone who has used the physical equivalent.",
    ],
    constraint: [
      "Three signals redraw continuously against a moving time window. Built as ordinary interface updates this stutters, and a monitoring trace that stutters is immediately wrong to anyone familiar with one.",
      "It has to hold a steady frame rate while staying interactive.",
    ],
    built: [
      { title: "Canvas rendering on a rolling buffer", text: "Three channels drawn to canvas against a continuously moving sixty-second window rather than as interface nodes, so the traces stay smooth as they scroll." },
      { title: "Interactive markers", text: "Column markers can be placed and moved against the live trace — the interaction an operator actually performs on this class of instrument." },
      { title: "Operator signal controls", text: "Hold-to-distort applies live distortion to a running signal, so a scenario can be demonstrated on demand rather than waited for." },
      { title: "Predictable state", text: "Signal generation, buffer and interaction state kept in one store, so what is on screen is always derived from one source rather than several components disagreeing." },
    ],
    outcomes: {
      columns: ["Measure", "Before", "After"],
      rows: [
        ["Signal channels rendered live", "—", "3"],
        ["Rolling time window", "—", "60 seconds"],
        ["Hardware required", "Dedicated instrument", "A browser"],
      ],
    },
    differently: [
      "The first implementation updated component state on every animation frame — the obvious approach and the wrong one, since it re-rendered the tree sixty times a second.",
      "Moving the signal path onto the canvas directly, keeping the component layer for the interface around it, is what made it hold frame rate.",
    ],
    expertise: ["software-product-engineering", "ui-ux-design"],
  },
  {
    slug: "multi-source-job-api",
    industry: "Recruitment Technology",
    title: "One schema for job listings that live on platforms without APIs",
    summary:
      "A crawler that pulls public job listings from recruitment platforms with no API, normalises every source to one identical schema, and serves them from an authenticated endpoint on a schedule.",
    seoTitle: "Case Study: One API for Job Platforms Without APIs",
    seoDescription:
      "A FastAPI service for an Austrian agency that crawls job platforms with no API, normalises listings to one schema and serves them behind an API key.",
    facts: [
      { label: "Client", value: "An Austrian digital agency" },
      { label: "Industry", value: "Recruitment Technology" },
      { label: "Region", value: "Austria" },
      { label: "Engagement", value: "Project-based" },
      { label: "Duration", value: "Delivered, in production use" },
      { label: "Team", value: "1 engineer" },
    ],
    stack: ["Python", "FastAPI", "Playwright", "JSON Schema", "Render"],
    problem: [
      "The listings the client needed were published on recruitment platforms built for candidates to browse, not for systems to read. No REST API, no export, no feed.",
      "Each platform structures its listings differently, so consuming two of them meant writing and maintaining two integrations — and a third platform would mean a third.",
    ],
    constraint: [
      "One platform runs on software that holds an authenticated session and paginates over POST requests with CSRF protection. It cannot be read by requesting a URL.",
      "The output feeds another system, so the schema mattered more than the extraction: a consumer should integrate once and never care how many sources sit behind it.",
    ],
    built: [
      { title: "One schema, many sources", text: "Every source returns the identical job record regardless of where it came from. Adding a platform is a new source module, not a new integration for whoever consumes the data." },
      { title: "Session, CSRF and POST pagination handled", text: "The primary platform is read the way a signed-in person reads it — session established, tokens carried, pages walked — because there is no other route in." },
      { title: "An authenticated endpoint", text: "Results are served over HTTP behind an API key, with the source selectable per request, so the consumer asks for what it needs rather than receiving a dump." },
      { title: "Scheduled, not on demand", text: "Listings refresh on a schedule rather than on every request, so the platforms see a predictable, modest pattern of traffic and the consumer gets an instant response." },
    ],
    outcomes: {
      columns: ["Measure", "Before", "After"],
      rows: [
        ["Sources behind one schema", "—", "2, extensible"],
        ["Integrations required by the consumer", "One per platform", "1"],
        ["Listings from the primary source", "—", "100+"],
        ["Access", "—", "API key required"],
      ],
      note: "Crawling was agreed with the platform owner rather than assumed. The listings are public and the client had permission — worth stating, because the alternative is a capability that cannot be discussed openly.",
    },
    differently: [
      "The first version modelled each source close to its own structure, which was faster to write and pushed the difference onto whoever consumed it.",
      "Normalising to one schema at the source boundary was the right call and should have been the starting point.",
    ],
    expertise: ["software-product-engineering", "data-engineering"],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const projects = [
  { industry: "Manufacturing", country: "United Kingdom", name: "Esprala Drinks", text: "An e-commerce platform for a soft drink manufacturer." },
  { industry: "Consumer Goods", name: "Al Shalal Pure Drinking Water", text: "A website and search presence for a drinking water company." },
  { industry: "Professional Services", name: "Accounts4All", text: "A web platform for an accounting services provider." },
  { industry: "Technology Services", name: "SWSITSERVICES", text: "A business platform for an IT services company." },
  { industry: "Healthcare", name: "CarePlus Pharmacy", text: "A digital presence and information platform for a pharmacy group." },
  { industry: "Education", name: "Stars Valley School System", text: "A web platform for a school system, covering public information and admissions." },
] as const;

/** Client testimonials. */
export const testimonials = [
  { quote: "They accommodated the UK time zone, which was extremely helpful and timely.", result: "Scope of work met our requirements and led to increased traffic to our page.", role: "Director", company: "Esprala Drinks", headline: "Increased traffic", tag: "Manufacturing · UK", meta: ["Manufacturing · United Kingdom", "E-commerce development", "2021"] },
  { quote: "They were professional with good communication and flexible approach.", result: "Organic SEO ranking on the first page of Google in some main keywords, which has led to regular enquiries and orders.", role: "Owner", company: "Al Shalal Pure Drinking Water", headline: "Page one on Google", tag: "Consumer goods", meta: ["Consumer Goods", "Website and search visibility", "2020"] },
  { quote: "They gave us complete details, information about the features, and how to use the WordPress dashboard.", result: "User friendly interface helped in better reviews by parents and students and online admission feature helped in easing the procedure.", role: "Owner", company: "Stars Valley School System", headline: "Online admissions", tag: "Education", meta: ["Education", "School platform with online admissions", "2021"] },
  { quote: "We were fully satisfied with the results of the partnership.", result: "It gave us proper visibility and identity world wide.", role: "Owner", company: "Accounts4All", headline: "Worldwide visibility", tag: "Professional services", meta: ["Professional Services", "Web application with booking and payments", "2023"] },
] as const;
