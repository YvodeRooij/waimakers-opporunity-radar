import type { RawSignal, SourceConfig } from "@/lib/types";

export const sources: SourceConfig[] = [
  {
    id: "google-news-ai-nl",
    name: "Google News AI NL",
    url: "https://news.google.com/rss/search?q=(AI%20OR%20GenAI%20OR%20automatisering)%20Nederland%20bedrijf%20when:30d&hl=nl&gl=NL&ceid=NL:nl",
    kind: "news",
    intent: "market-intel",
    description:
      "Fresh company and public-sector news around AI, GenAI, automation, and digital transformation in the Netherlands.",
    keywords: [
      "ai",
      "genai",
      "automatisering",
      "kunstmatige intelligentie",
      "bedrijf",
      "digitalisering",
      "implementatie",
      "samenwerking"
    ],
    priority: 80,
    maxSignals: 8
  },
  {
    id: "tenderned-ai",
    name: "TenderNed AI tenders",
    url: "https://www.tenderned.nl/aankondigingen/overzicht?zoekterm=kunstmatige%20intelligentie",
    kind: "tenders",
    intent: "direct-demand",
    description:
      "Dutch public-sector procurement signals for AI, GenAI, data, and digital transformation demand.",
    keywords: [
      "kunstmatige intelligentie",
      "artificial intelligence",
      "generatieve ai",
      "genai",
      "data",
      "digitale transformatie",
      "implementatie",
      "advies"
    ],
    priority: 96,
    maxSignals: 8,
    seedUrls: []
  },
  {
    id: "tenderned-automation",
    name: "TenderNed automation",
    url: "https://www.tenderned.nl/aankondigingen/overzicht?zoekterm=automatisering",
    kind: "tenders",
    intent: "direct-demand",
    description:
      "Dutch procurement pages for automation, workflow, document processing, and implementation work.",
    keywords: [
      "automatisering",
      "workflow",
      "proces",
      "rpa",
      "document",
      "implementatie",
      "software",
      "advies"
    ],
    priority: 94,
    maxSignals: 8,
    seedUrls: ["https://www.tenderned.nl/aankondigingen/overzicht/425763"]
  },
  {
    id: "ted-ai-netherlands",
    name: "TED EU AI Netherlands",
    url: "https://ted.europa.eu/en/search/result?query=artificial%20intelligence%20netherlands",
    kind: "tenders",
    intent: "direct-demand",
    description:
      "European tender search for AI and automation demand that can include Dutch authorities and EU buyers.",
    keywords: [
      "artificial intelligence",
      "automation",
      "netherlands",
      "data",
      "software",
      "consultancy",
      "framework",
      "implementation"
    ],
    priority: 88,
    maxSignals: 6
  },
  {
    id: "freelance-ai",
    name: "Freelance.nl AI assignments",
    url: "https://www.freelance.nl/ai-engineer",
    kind: "marketplace",
    intent: "direct-demand",
    description:
      "Interim AI, RPA, document intelligence, and automation assignments from Dutch freelance marketplaces.",
    keywords: [
      "ai engineer",
      "automation",
      "rpa",
      "document intelligence",
      "compliance",
      "genai",
      "machine learning",
      "data scientist"
    ],
    priority: 90,
    maxSignals: 12,
    seedUrls: [
      "https://www.freelance.nl/opdracht/1166753-freelance-ai-engineer",
      "https://www.freelance.nl/opdracht/1165190-interim-ai-engineer",
      "https://www.freelance.nl/opdracht/1160007-ai-solutions-engineer",
      "https://www.freelance.nl/opdracht/1151924-data-scientist-ai-developer-rpa",
      "https://www.freelance.nl/opdracht/1166711-rpa-infrastructure-engineer",
      "https://www.freelance.nl/opdracht/1165053-automation-developer",
      "https://www.freelance.nl/opdracht/1154958-data-specialist-statistics-data-analytics-process-automation",
      "https://www.freelance.nl/opdracht/1155150-rpa-modelleur",
      "https://www.freelance.nl/opdracht/1152558-rpa-developer",
      "https://www.freelance.nl/opdracht/1164243-scada-automation-engineer"
    ]
  },
  {
    id: "vacaturebank-ai",
    name: "Vacaturebank.ai",
    url: "https://vacaturebank.ai/",
    kind: "jobs",
    intent: "hiring-signal",
    description:
      "Specialist AI job board showing companies building internal AI and automation capability.",
    keywords: [
      "ai",
      "automation",
      "enablement",
      "strategy consultant",
      "business analist",
      "algoritmen",
      "engineer",
      "digital"
    ],
    priority: 82,
    maxSignals: 10
  },
  {
    id: "agconnect-ai-jobs",
    name: "AG Connect vacancies",
    url: "https://www.agconnect.nl/vacatures",
    kind: "jobs",
    intent: "hiring-signal",
    description:
      "Dutch IT vacancy feed where AI, process automation, architecture, and data roles reveal buying intent.",
    keywords: [
      "process automation",
      "ai specialist",
      "solution architect",
      "data",
      "automatisering",
      "cloud",
      "integration",
      "consultant"
    ],
    priority: 78,
    maxSignals: 8
  },
  {
    id: "werkenvoornederland-ai",
    name: "Werken voor Nederland AI",
    url: "https://www.werkenvoornederland.nl/vacatures?term=kunstmatige%20intelligentie",
    kind: "jobs",
    intent: "hiring-signal",
    description:
      "Public-sector hiring signals around AI, data labs, and automation in ministries and agencies.",
    keywords: [
      "kunstmatige intelligentie",
      "data",
      "machine learning",
      "automatisering",
      "innovatie",
      "rijksoverheid",
      "analist",
      "engineer"
    ],
    priority: 76,
    maxSignals: 6
  },
  {
    id: "sweav-careers",
    name: "Sweav careers",
    url: "https://www.sweav.works/careers/",
    kind: "careers",
    intent: "partner-signal",
    description:
      "Hiring and freelance-network signals from a consultancy marketplace in Amsterdam.",
    keywords: [
      "operations",
      "assistant",
      "working student",
      "business development",
      "freelance",
      "project",
      "marketing"
    ],
    priority: 70,
    maxSignals: 6
  },
  {
    id: "sweav-services",
    name: "Sweav services",
    url: "https://www.sweav.works/",
    kind: "company",
    intent: "partner-signal",
    description:
      "Service language around private equity, corporates, scale-ups, and expert matching.",
    keywords: [
      "private equity",
      "corporates",
      "scale-ups",
      "expert",
      "project",
      "strategy",
      "growth"
    ],
    priority: 62,
    maxSignals: 5
  },
  {
    id: "waimakers-tools",
    name: "WAIMAKERS tools",
    url: "https://www.waimakers.com/en/resources/ai-tools",
    kind: "tools",
    intent: "waimakers-reference",
    description:
      "The public WAIMAKERS AI tools directory used as a recommendation map.",
    keywords: [
      "chatgpt",
      "claude",
      "copilot",
      "perplexity",
      "n8n",
      "zapier",
      "cursor",
      "make.com"
    ],
    priority: 52,
    maxSignals: 8
  },
  {
    id: "waimakers-make",
    name: "WAIMAKERS Make",
    url: "https://www.waimakers.com/en/what-we-do/make",
    kind: "reference",
    intent: "waimakers-reference",
    description:
      "WAIMAKERS build offers, proof points, and client-story language.",
    keywords: [
      "automation",
      "agents",
      "workflow",
      "knowledge",
      "implementation",
      "make",
      "tools"
    ],
    priority: 48,
    maxSignals: 5
  }
];

export const fallbackSignals: RawSignal[] = [
  fallback({
    sourceId: "tenderned-automation",
    title: "Raamovereenkomst elektrotechnische en procesautomatisering",
    summary:
      "Waterschap Rivierenland is tendering a multi-year framework for electrotechnical installations and process automation work across water-system and wastewater assets.",
    url: "https://www.tenderned.nl/aankondigingen/overzicht/425763",
    evidence: [
      "Buyer: Waterschap Rivierenland.",
      "Problem: multi-year elektrotechnische installaties and procesautomatisering work for iWA2.0/iPA2.0 across stuwen, gemalen, meetpunten, rioolgemalen and rioolwaterzuiveringsinstallaties.",
      "Budget: EUR 100,000,000 indication.",
      "Published: 21-05-2026.",
      "Vragen deadline: 10-06-2026.",
      "Sluitingsdatum: 02-07-2026.",
      "Start: 01-08-2026.",
      "Duration: 60 months plus four 12-month options, maximum 108 months."
    ]
  }),
  fallback({
    sourceId: "freelance-ai",
    title: "Freelance AI Engineer",
    summary:
      "A published Freelance.nl assignment for a pragmatic AI Engineer integrating LLM and agent-based functionality into enterprise product flows.",
    url: "https://www.freelance.nl/opdracht/1166753-freelance-ai-engineer",
    evidence: [
      "Status: Gepubliceerd",
      "Publicatiedatum: 6-5-2026",
      "LLM's and agent-based solutions in an enterprise environment."
    ]
  }),
  fallback({
    sourceId: "freelance-ai",
    title: "RPA Infrastructure Engineer",
    summary:
      "A published Freelance.nl assignment for RPA infrastructure engineering, relevant for automation architecture and operational reliability.",
    url: "https://www.freelance.nl/opdracht/1166711-rpa-infrastructure-engineer",
    evidence: [
      "Status: Gepubliceerd",
      "Publicatiedatum: 6-5-2026",
      "RPA Infrastructure Engineer."
    ]
  }),
  fallback({
    sourceId: "freelance-ai",
    title: "Automation Developer",
    summary:
      "A published Freelance.nl assignment for automation development, indicating near-term delivery demand around workflow and technical implementation.",
    url: "https://www.freelance.nl/opdracht/1165053-automation-developer",
    evidence: [
      "Status: Gepubliceerd",
      "Publicatiedatum: 23-4-2026",
      "Automation Developer."
    ]
  }),
  fallback({
    sourceId: "freelance-ai",
    title: "SCADA / Automation Engineer",
    summary:
      "A published Freelance.nl assignment for SCADA and automation engineering, relevant for industrial automation and process-control contexts.",
    url: "https://www.freelance.nl/opdracht/1164243-scada-automation-engineer",
    evidence: [
      "Status: Gepubliceerd",
      "Publicatiedatum: 17-4-2026",
      "SCADA / Automation Engineer."
    ]
  }),
  fallback({
    sourceId: "vacaturebank-ai",
    title: "Quality Engineering Architect - Data & AI Enablement at CGI",
    summary:
      "CGI is hiring for data and AI enablement, a strong signal for organisations building repeatable AI delivery and quality practices.",
    url: "https://vacaturebank.ai/jobs",
    evidence: [
      "Vacaturebank.ai listed: Quality Engineering Architect - Data & AI Enablement, CGI, Randstad, Netherlands."
    ]
  }),
  fallback({
    sourceId: "vacaturebank-ai",
    title: "AI & Data Engineer [Interim] at Riverflex",
    summary:
      "Riverflex is advertising an interim AI and data engineering role in Rotterdam, which can indicate a near-term delivery or capability gap.",
    url: "https://vacaturebank.ai/jobs",
    evidence: [
      "Vacaturebank.ai listed: AI & Data Engineer [Interim], Riverflex, Rotterdam, Zuid-Holland, Netherlands."
    ]
  }),
  fallback({
    sourceId: "vacaturebank-ai",
    title: "Product Owner GenAI at Rabobank",
    summary:
      "Rabobank hiring for GenAI product ownership suggests active internal productisation of generative AI capabilities.",
    url: "https://vacaturebank.ai/jobs",
    evidence: [
      "Vacaturebank.ai listed: Product Owner GenAI, Rabobank, Utrecht, Netherlands."
    ]
  }),
  fallback({
    sourceId: "vacaturebank-ai",
    title: "Forward Deployed AI Engineer at KPMG Nederland",
    summary:
      "KPMG hiring forward-deployed AI engineers indicates demand for client-facing AI implementation and prototype delivery capacity.",
    url: "https://vacaturebank.ai/jobs",
    evidence: [
      "Vacaturebank.ai listed: Forward Deployed AI Engineer, KPMG Nederland, Amstelveen."
    ]
  }),
  fallback({
    sourceId: "agconnect-ai-jobs",
    title: "Process Automation & AI Specialist vacancy signal",
    summary:
      "Specialist hiring around process automation and AI is a buying signal for workflow discovery, tool selection, and prototype delivery.",
    url: "https://www.agconnect.nl/vacatures",
    evidence: ["Process Automation & AI Specialist, AI Solution Architect."]
  }),
  fallback({
    sourceId: "werkenvoornederland-ai",
    title: "Public-sector AI and data capability",
    summary:
      "Government AI and data roles reveal where departments are investing in data labs, automation, machine learning, and responsible implementation.",
    url: "https://www.werkenvoornederland.nl/vacatures?term=kunstmatige%20intelligentie",
    evidence: [
      "Kunstmatige intelligentie, dataanalyse, machine learning, vernieuwende datatechnieken."
    ]
  }),
  fallback({
    sourceId: "sweav-careers",
    title: "Executive & Operations Assistant",
    summary:
      "Sweav is hiring operations support, which can indicate recurring coordination, inbox, scheduling, and meeting-load pain.",
    url: "https://www.sweav.works/careers/",
    evidence: ["Executive & Operations Assistant", "Working @ Sweav"]
  }),
  fallback({
    sourceId: "sweav-careers",
    title: "Working Student Vacancies",
    summary:
      "Multiple junior or working-student openings suggest scalable onboarding and repeatable task enablement needs.",
    url: "https://www.sweav.works/careers/",
    evidence: ["Working Student Vacancies", "entrepreneurial and creative people"]
  }),
  fallback({
    sourceId: "waimakers-tools",
    title: "AI Tools Directory",
    summary:
      "WAIMAKERS already curates AI tools for business users, making it a useful source for matching opportunities to recommended tools.",
    url: "https://www.waimakers.com/en/resources/ai-tools",
    evidence: [
      "Curated AI tools for business, tool comparison, enablement, and adoption."
    ]
  })
];

function fallback({
  sourceId,
  title,
  summary,
  url,
  evidence
}: {
  sourceId: string;
  title: string;
  summary: string;
  url: string;
  evidence: string[];
}): RawSignal {
  const source = sources.find((item) => item.id === sourceId);

  if (!source) {
    throw new Error(`Missing source for fallback signal: ${sourceId}`);
  }

  return {
    id: `fallback-${sourceId}-${slugify(title)}`,
    sourceId: source.id,
    sourceName: source.name,
    sourceUrl: source.url,
    sourceKind: source.kind,
    sourceIntent: source.intent,
    sourcePriority: source.priority,
    title,
    summary,
    url,
    evidence,
    provenance: "fallback",
    lastVerifiedAt: "2026-05-26"
  };
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}
