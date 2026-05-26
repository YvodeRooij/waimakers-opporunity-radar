import type {
  Opportunity,
  OpportunityCategory,
  CommercialFit,
  ConfidenceLevel,
  OwnerQualification,
  RawSignal,
  SignalStrength,
  SourceIntent,
  SourceKind,
  WaimakersPillar
} from "@/lib/types";

type Rule = {
  category: OpportunityCategory;
  pillar: WaimakersPillar;
  tool: string;
  toolUrl: string;
  keywords: string[];
  preferredKinds?: SourceKind[];
  fitReason: string;
  firstMove: string;
  nextSteps: string[];
  dealMotion: string;
  stakeholder: string;
  reasonToAct: string;
};

const rules: Rule[] = [
  {
    category: "Tender/RFP",
    pillar: "Lead",
    tool: "AI Opportunity Scan + Bid Support",
    toolUrl: "https://www.waimakers.com/en/what-we-do/lead",
    preferredKinds: ["tenders"],
    keywords: [
      "tender",
      "aanbesteding",
      "rfp",
      "raamovereenkomst",
      "marktconsultatie",
      "procurement",
      "framework"
    ],
    fitReason:
      "A formal notice usually means there is a buyer, a timeline, and a procurement route. WAIMAKERS should quickly decide whether to bid, partner, or pass.",
    firstMove:
      "Do a 15-minute go/no-go: is this a services/adoption opportunity WAIMAKERS can win or partner on, or mainly a supply tender to pass?",
    nextSteps: [
      "Read the public notice and identify buyer, deadline, scope, and constraints.",
      "Check budget, award criteria, eligibility, and whether services/adoption work is actually in scope.",
      "Map the request to Learn, Lead, or Make and decide whether WAIMAKERS should prime, partner, or pass.",
      "Draft a concise approach note with proof points, assumptions, and an early clarification question."
    ],
    dealMotion: "Bid/no-bid review",
    stakeholder: "Procurement lead or digital transformation owner",
    reasonToAct:
      "A formal tender has a procurement clock. The useful question is whether the scope contains work WAIMAKERS can realistically win."
  },
  {
    category: "Automation",
    pillar: "Make",
    tool: "Workflow Automation Prototype",
    toolUrl: "https://www.waimakers.com/en/what-we-do/make",
    keywords: [
      "automation",
      "automatisering",
      "operations",
      "assistant",
      "administration",
      "workflow",
      "process",
      "proces",
      "back office",
      "rpa",
      "robotic",
      "document",
      "llm",
      "agents",
      "agent-based",
      "productflows",
      "product flows"
    ],
    fitReason:
      "The listing shows active demand for automation capability. WAIMAKERS should first confirm the workflow, systems, and buyer pain before proposing a prototype.",
    firstMove:
      "Qualify the listing first: buyer, rate/budget, start date, route to contract, and whether WAIMAKERS can sell a team outcome rather than a single freelancer.",
    nextSteps: [
      "Open the source and confirm buyer, scope, deadline, and route to contact.",
      "Check whether the work includes workflow design, AI-assisted automation, integration, or process improvement.",
      "Check rate, expected hours, duration, and whether agencies/suppliers are accepted.",
      "If there is a clear fit, send a short outreach note offering a scoping call and small prototype."
    ],
    dealMotion: "Automation scoping call",
    stakeholder: "Operations, transformation, or process owner",
    reasonToAct:
      "Manual workflow pressure is usually visible before a formal AI roadmap exists."
  },
  {
    category: "AI adoption",
    pillar: "Learn",
    tool: "AI Champions Programme",
    toolUrl:
      "https://www.waimakers.com/en/what-we-do/learn/ai-champions-programme",
    keywords: [
      "enablement",
      "strategy consultant",
      "student",
      "training",
      "learning",
      "join",
      "people",
      "team",
      "adoption",
      "generative ai",
      "genai",
      "champions"
    ],
    fitReason:
      "The signal suggests a team is trying to adopt AI in daily work. WAIMAKERS can help if there is a concrete group, workflow, and owner.",
    firstMove:
      "Position AI enablement around the team's actual weekly work instead of generic prompt training.",
    nextSteps: [
      "Pick three common tasks from the target team.",
      "Turn them into prompt templates, assistant examples, and simple usage rules.",
      "Run a short workshop and appoint one internal owner."
    ],
    dealMotion: "Adoption pilot",
    stakeholder: "People lead, transformation lead, or team manager",
    reasonToAct:
      "Hiring and adoption language often means the organisation has energy but not yet a repeatable way of working."
  },
  {
    category: "Knowledge work",
    pillar: "Make",
    tool: "Knowledge Search",
    toolUrl: "https://www.waimakers.com/en/what-we-do/make",
    keywords: [
      "strategy",
      "consultancy",
      "private equity",
      "venture",
      "corporate finance",
      "cases",
      "research",
      "analysis",
      "zoeken",
      "search",
      "knowledge"
    ],
    fitReason:
      "The signal points to expensive research or advisory work where faster knowledge search and cited synthesis could remove friction.",
    firstMove:
      "Show how a knowledge assistant can turn internal documents, deal notes, or project history into quick cited answers.",
    nextSteps: [
      "Select a narrow knowledge base.",
      "Define five high-frequency questions.",
      "Prototype retrieval with citations and human review."
    ],
    dealMotion: "Knowledge assistant",
    stakeholder: "Consulting, strategy, or knowledge-management lead",
    reasonToAct:
      "Knowledge work is expensive when experts repeatedly reconstruct the same answers."
  },
  {
    category: "Data & governance",
    pillar: "Lead",
    tool: "Responsible AI Discovery",
    toolUrl: "https://www.waimakers.com/en/what-we-do/lead",
    keywords: [
      "compliance",
      "governance",
      "risk",
      "regulated",
      "privacy",
      "security",
      "algoritmen",
      "data",
      "azure ai",
      "machine learning",
      "foundry"
    ],
    fitReason:
      "The signal combines AI with data, risk, compliance, or architecture, so the first step should clarify value, controls, owners, and safe implementation.",
    firstMove:
      "Lead with a responsible-AI discovery sprint that maps one use case to data, controls, owners, and measurable value.",
    nextSteps: [
      "Clarify the regulated workflow and data classes.",
      "Name the controls needed for human review, logging, and evaluation.",
      "Propose a pilot with governance baked into the delivery plan."
    ],
    dealMotion: "Responsible AI sprint",
    stakeholder: "Data, risk, compliance, or architecture lead",
    reasonToAct:
      "Teams often stall when the use case is attractive but ownership and controls are unclear."
  },
  {
    category: "Commercial efficiency",
    pillar: "Make",
    tool: "Email Acceleration",
    toolUrl: "https://www.waimakers.com/en/what-we-do/make",
    keywords: [
      "business development",
      "sales",
      "expansion",
      "client",
      "growth",
      "marketing",
      "lead",
      "contact",
      "customer"
    ],
    fitReason:
      "The signal suggests commercial follow-up, prospecting, or client communication where better prioritisation and drafting could create immediate value.",
    firstMove:
      "Lead with a demo that turns messy account notes into a clear outreach email and next-best action.",
    nextSteps: [
      "Collect three example outreach scenarios.",
      "Draft a reusable email and research template.",
      "Pilot the workflow with one commercial owner for one week."
    ],
    dealMotion: "Commercial workflow",
    stakeholder: "Commercial lead or account owner",
    reasonToAct:
      "Commercial teams feel the pain when follow-up quality depends on individual discipline."
  },
  {
    category: "Content operations",
    pillar: "Make",
    tool: "Content at Scale",
    toolUrl: "https://www.waimakers.com/en/what-we-do/make",
    keywords: ["content", "brand", "newsletter", "thinking", "press", "copy"],
    fitReason:
      "The signal contains publishing or brand language, so the WAIMAKERS angle is a controlled draft-review-approve workflow rather than generic content automation.",
    firstMove:
      "Offer a brand-safe content workflow that drafts, reviews, and repurposes one source into multiple formats.",
    nextSteps: [
      "Capture the tone-of-voice rules.",
      "Design a draft-review-approve loop.",
      "Measure production time and edit distance."
    ],
    dealMotion: "Content workflow",
    stakeholder: "Marketing or communications lead",
    reasonToAct:
      "Content pressure is a practical entry point for AI because the review loop is visible."
  },
  {
    category: "Tool radar",
    pillar: "Learn",
    tool: "AI Tools Directory",
    toolUrl: "https://www.waimakers.com/en/resources/ai-tools",
    preferredKinds: ["tools", "reference"],
    keywords: [
      "tool",
      "chatgpt",
      "claude",
      "copilot",
      "n8n",
      "zapier",
      "perplexity",
      "cursor",
      "make.com",
      "lovable"
    ],
    fitReason:
      "This is mainly useful for matching the right AI tool to a real workflow before deciding whether a custom build is needed.",
    firstMove:
      "Use WAIMAKERS' tools directory to create a shortlist tied to the user's work and data constraints.",
    nextSteps: [
      "Clarify the task and data sensitivity.",
      "Compare tool options against adoption friction.",
      "Recommend a lightweight pilot with success criteria."
    ],
    dealMotion: "Tool selection",
    stakeholder: "Team lead or transformation owner",
    reasonToAct:
      "Tool decisions become easier when they are anchored in actual work instead of feature lists."
  }
];

const defaultRule: Rule = {
  category: "Partnership",
  pillar: "Lead",
  tool: "Use Case Discovery Sprint",
  toolUrl: "https://www.waimakers.com/en/what-we-do/lead",
  keywords: [],
  fitReason:
    "The source contains a business-development signal that needs discovery before recommending a tool or build.",
  firstMove:
    "Start with a focused discovery note: what changed, why now, and what AI opportunity might be worth testing.",
  nextSteps: [
    "Validate the signal with a short research note.",
    "Map likely stakeholders and business goals.",
    "Propose one low-risk discovery call."
  ],
  dealMotion: "Discovery sprint",
  stakeholder: "Business owner or transformation lead",
    reasonToAct:
    "The signal is interesting enough to qualify, but not yet specific enough to pitch a build."
};

const intentBoost: Record<SourceIntent, number> = {
  "direct-demand": 18,
  "hiring-signal": 10,
  "market-intel": 4,
  "partner-signal": 8,
  "waimakers-reference": -2
};

const kindBoost: Record<SourceKind, number> = {
  careers: 6,
  company: 4,
  jobs: 7,
  marketplace: 12,
  news: 4,
  reference: -2,
  search: 12,
  tenders: 14,
  tools: -4
};

export function classifySignal(signal: RawSignal): Opportunity {
  const haystack = `${signal.title} ${signal.summary} ${signal.evidence.join(
    " "
  )}`.toLowerCase();

  const matchedRules = rules
    .map((rule) => {
      const keywordHits = rule.keywords.filter((keyword) =>
        haystack.includes(keyword.toLowerCase())
      );
      const kindHit = rule.preferredKinds?.includes(signal.sourceKind) ? 2 : 0;

      return {
        rule,
        hits: keywordHits,
        weight: keywordHits.length + kindHit
      };
    })
    .filter((match) => match.weight > 0)
    .sort((a, b) => b.weight - a.weight);

  const best = matchedRules[0]?.rule ?? defaultRule;
  const hits = matchedRules[0]?.hits ?? [];
  const uniqueTags = Array.from(
    new Set([
      signal.sourceKind,
      signal.sourceIntent,
      ...hits,
      signal.sourceName.toLowerCase().replace(/\s+/g, "-")
    ])
  ).slice(0, 6);
  const baseScore = 44 + hits.length * 7;
  const priorityBoost = Math.round((signal.sourcePriority - 60) / 4);
  const rawScore = Math.min(
    98,
    Math.max(
      36,
      baseScore +
        priorityBoost +
        intentBoost[signal.sourceIntent] +
        kindBoost[signal.sourceKind]
    )
  );
  const commercial = assessCommercialFit(signal, haystack);
  const score = applyCommercialScore(rawScore, commercial.fit);
  const signalStrength = strengthFor(score);

  return {
    ...signal,
    category: best.category,
    pillar: best.pillar,
    score,
    urgency: score >= 84 ? "High" : score >= 68 ? "Medium" : "Low",
    signalStrength,
    commercialFit: commercial.fit,
    commercialScore: commercial.score,
    commercialReason: commercial.reason,
    dealMotion: best.dealMotion,
    stakeholder: best.stakeholder,
    reasonToAct: best.reasonToAct,
    fitReason: best.fitReason,
    suggestedTool: best.tool,
    suggestedToolUrl: best.toolUrl,
    tags: uniqueTags,
    firstMove: best.firstMove,
    nextSteps: best.nextSteps,
    ownerBrief: createOwnerBrief(signal, best, haystack)
  };
}

function createOwnerBrief(
  signal: RawSignal,
  rule: Rule,
  haystack: string
): Opportunity["ownerBrief"] {
  const evidenceText = signal.evidence.join(" ");
  const buyer =
    matchField(evidenceText, /Buyer:\s*([^.;]+)/i) ||
    matchField(evidenceText, /Opdrachtgever:\s*([^.;]+)/i) ||
    (signal.sourceKind === "tenders" ? "Public buyer, not captured yet" : "") ||
    "Buyer not captured yet";
  const timing = timingBrief(signal, evidenceText);
  const money = moneyBrief(signal, evidenceText);
  const problem = problemBrief(signal, haystack);
  const missingInfo = missingInfoFor(signal, buyer, timing, money);
  const qualification = qualificationFor(
    signal,
    buyer,
    timing,
    money,
    missingInfo
  );

  return {
    qualification,
    confidence: confidenceFor(signal, qualification, missingInfo),
    buyer,
    problem,
    timing,
    money,
    verdict: verdictFor(signal, rule),
    missingInfo
  };
}

function problemBrief(signal: RawSignal, haystack: string) {
  const title = signal.title.toLowerCase();

  if (title.includes("high-performance voorziening")) {
    return "TU/e wants to acquire high-performance AI research infrastructure. The likely problem is compute capacity, access, management, and support for AI researchers. For WAIMAKERS this is only interesting if the notice includes adoption, use-case, governance, or implementation services around that platform.";
  }

  if (title.includes("procesautomatisering")) {
    if (title.includes("elektrotechnische")) {
      return "Waterschap Rivierenland needs multi-year electrotechnical and process-automation work across water-system and wastewater assets. This is a large operational continuity and asset-modernisation programme, not a generic AI idea.";
    }

    return "The buyer needs process automation to be replaced or modernised in a future-proof, risk-based way. This is closer to operational continuity and control than a generic AI project.";
  }

  if (title.includes("bedienketen") || title.includes("rijkswaterstaat")) {
    return "The buyer appears to need coordination across industrial automation, traffic centres, operating posts, and controlled assets. The owner question is whether WAIMAKERS can help with workflow, governance, or decision support around that operating chain.";
  }

  if (signal.sourceKind === "marketplace") {
    return `A buyer is looking for delivery capacity around ${signal.title}. The problem is probably near-term implementation pressure, but the current extract does not prove the business pain yet.`;
  }

  if (haystack.includes("besparing") || haystack.includes("saved")) {
    return "The signal points to measurable efficiency pressure: time saved, cost avoided, or manual work removed.";
  }

  if (signal.sourceKind === "tenders") {
    return "There is a formal procurement signal, but the exact business problem is not captured in the current extract. Open the notice before spending serious bid time.";
  }

  return "There is a visible AI or automation signal, but the buyer problem needs qualification before WAIMAKERS should invest time.";
}

function qualificationFor(
  signal: RawSignal,
  buyer: string,
  timing: string,
  money: string,
  missingInfo: string[]
): OwnerQualification {
  if (signal.sourceIntent === "waimakers-reference") {
    return "Monitor only";
  }

  if (signal.sourceKind === "tenders") {
    return "Bid/no-bid needed";
  }

  const lacksOwner =
    buyer.includes("not captured") ||
    timing.includes("not captured") ||
    money.includes("not captured") ||
    money.includes("No budget");

  if (signal.sourceKind === "marketplace" || lacksOwner) {
    return "Qualify first";
  }

  if (signal.sourceKind === "search" || signal.sourceKind === "news") {
    return missingInfo.length > 1 ? "Partner/pass check" : "Qualify first";
  }

  return "Ready to contact";
}

function confidenceFor(
  signal: RawSignal,
  qualification: OwnerQualification,
  missingInfo: string[]
): ConfidenceLevel {
  if (signal.provenance === "fallback") {
    return missingInfo.length > 1 ? "Low" : "Medium";
  }

  if (qualification === "Ready to contact" && missingInfo.length === 0) {
    return "High";
  }

  if (missingInfo.length >= 3 || signal.sourceKind === "search") {
    return "Low";
  }

  return "Medium";
}

function timingBrief(signal: RawSignal, evidenceText: string) {
  const closingDeadline =
    matchField(evidenceText, /Sluitingsdatum:\s*([^.;]+)/i) ||
    matchField(evidenceText, /Inschrijven tot:\s*([^.;]+)/i) ||
    matchField(evidenceText, /Uiterste datum:\s*([^.;]+)/i);
  const questionDeadline = matchField(evidenceText, /Vragen deadline:\s*([^.;]+)/i);
  const deadline =
    closingDeadline ||
    matchField(evidenceText, /Deadline:\s*([^.;]+)/i) ||
    matchField(evidenceText, /Deadline\s+([^.;]+)/i);
  const published =
    matchField(evidenceText, /Publicatiedatum:\s*([0-9-]+)/i) ||
    matchField(evidenceText, /Published:\s*([^.;]+)/i);
  const duration =
    matchField(evidenceText, /(Duur|Duration|Looptijd):\s*([^.;]+)/i, 2) ||
    matchField(evidenceText, /(FTE):\s*([^.;]+)/i, 2);

  if (closingDeadline && questionDeadline) {
    return `Questions by ${questionDeadline}; final submission by ${closingDeadline}. This is active now and should be triaged immediately.`;
  }

  if (deadline) {
    return `Deadline captured: ${deadline}. Act before this date.`;
  }

  if (duration && published) {
    return `Published ${published}. Capacity signal captured: ${duration}. Check start date and submission deadline.`;
  }

  if (published) {
    return `Published ${published}. Deadline/start date is not captured here, so check the source before spending time.`;
  }

  if (signal.sourceKind === "tenders") {
    return "Tender clock is running, but the response deadline is not captured in this extract. First task: open TenderNed and find the closing date.";
  }

  return "Timing is not captured yet. Qualify start date, deadline, and expected decision window.";
}

function moneyBrief(signal: RawSignal, evidenceText: string) {
  const amount = (
    evidenceText.match(/(?:€|EUR)\s?[0-9][0-9.,\s]*(?:k|m|mln|million)?/i)?.[0] ||
    matchField(evidenceText, /(Budget|Geraamde waarde|Waarde|Tarief|Rate):\s*([^.;]+)/i, 2)
  ).trim();

  if (amount) {
    return `Money signal captured: ${amount}. Use this to decide whether the opportunity is worth pursuit time.`;
  }

  if (signal.sourceKind === "tenders") {
    return "Contract value is not captured. Treat this as unknown until the notice shows estimated value, framework size, or award criteria.";
  }

  if (signal.sourceKind === "marketplace") {
    return "Rate/budget is not captured. Do not pursue before checking rate, duration, hours, and whether a supplier team is allowed.";
  }

  return "No budget signal captured. Qualify value before writing a detailed plan.";
}

function missingInfoFor(
  signal: RawSignal,
  buyer: string,
  timing: string,
  money: string
) {
  const gaps = new Set<string>();

  if (buyer.includes("not captured")) {
    gaps.add("Buyer / decision owner");
  }

  if (timing.includes("not captured") || timing.includes("find the closing date")) {
    gaps.add("Deadline, start date, and decision window");
  }

  if (money.includes("not captured") || money.includes("unknown")) {
    gaps.add("Budget, contract value, rate, or framework size");
  }

  if (signal.sourceKind === "tenders") {
    gaps.add("Eligibility, award criteria, and whether WAIMAKERS should bid, partner, or pass");
    gaps.add("Service scope: strategy/adoption/implementation versus pure supply");
  }

  if (signal.sourceKind === "marketplace") {
    gaps.add("Whether suppliers/agencies are accepted or only individual freelancers");
    gaps.add("Concrete business pain behind the role");
  }

  return Array.from(gaps).slice(0, 5);
}

function verdictFor(signal: RawSignal, rule: Rule) {
  if (signal.title.toLowerCase().includes("high-performance voorziening")) {
    return "Spend 15 minutes, not half a day. This may be a large AI infrastructure procurement, but WAIMAKERS should only continue if there is a services, adoption, governance, or implementation angle. If it is mainly hardware/platform supply, partner or pass.";
  }

  if (signal.sourceKind === "tenders") {
    return `Worth a quick bid/no-bid review. Continue only if WAIMAKERS can credibly own ${rule.tool} or partner into the response.`;
  }

  if (signal.sourceKind === "marketplace") {
    return "Worth qualifying, not blindly pitching. Continue only if the listing allows supplier involvement and there is a process/workflow outcome WAIMAKERS can own.";
  }

  return "Worth a short qualification pass. Continue only if there is a named owner, clear pain, budget signal, and a WAIMAKERS-shaped next step.";
}

function matchField(value: string, pattern: RegExp, group = 1) {
  return value.match(pattern)?.[group]?.trim() ?? "";
}

function assessCommercialFit(
  signal: RawSignal,
  haystack: string
): { fit: CommercialFit; score: number; reason: string } {
  if (signal.sourceIntent === "waimakers-reference") {
    return {
      fit: "Weak talent signal",
      score: 10,
      reason:
        "This is WAIMAKERS reference material, useful for matching a proposition but not itself a commercial lead."
    };
  }

  const directDemandTerms = [
    "aanbesteding",
    "tender",
    "rfp",
    "raamovereenkomst",
    "opdracht",
    "freelance",
    "interim",
    "contract",
    "market consultation",
    "marktconsultatie"
  ];
  const problemTerms = [
    "handmatig",
    "manual",
    "foutgevoelig",
    "ineffici",
    "effici",
    "besparing",
    "cost",
    "kosten",
    "schaalbaarheid",
    "workflowautomatisering",
    "process automation",
    "procesautomatisering",
    "automatiseringspartner",
    "implementatie",
    "implementation",
    "digitale transformatie",
    "digital transformation"
  ];
  const initiativeTerms = [
    "lanceert",
    "launch",
    "sluit",
    "overeenkomst",
    "partner",
    "samenwerking",
    "investeert",
    "schaalt",
    "rollout",
    "centrale strategie"
  ];
  const genericHiringTerms = [
    "vacature",
    "jobs at",
    "hiring",
    "engineer at",
    "developer at",
    "senior ai engineer",
    "ai engineer at"
  ];
  const hasDirectDemand =
    signal.sourceKind === "tenders" ||
    signal.sourceKind === "marketplace" ||
    directDemandTerms.some((term) => haystack.includes(term));
  const hasProblem = problemTerms.some((term) => haystack.includes(term));
  const hasInitiative = initiativeTerms.some((term) => haystack.includes(term));
  const isGenericHiring =
    (signal.sourceKind === "jobs" || signal.sourceKind === "search") &&
    genericHiringTerms.some((term) => haystack.includes(term)) &&
    !hasDirectDemand &&
    !hasProblem &&
    !hasInitiative;

  if (
    (signal.sourceKind === "jobs" || signal.sourceKind === "careers") &&
    !hasDirectDemand
  ) {
    return {
      fit: "Weak talent signal",
      score: 28,
      reason:
        "This is a hiring or careers signal rather than an external buying moment. Keep it as market context, not an outreach action."
    };
  }

  if (hasDirectDemand || hasProblem) {
    if (signal.sourceKind === "tenders") {
      return {
        fit: "Ready to approach",
        score: 100,
        reason:
          "This is a formal tender or public notice. It likely has a buyer, timeline, and procurement process, so WAIMAKERS should review it for bid, partner, or pass."
      };
    }

    if (signal.sourceKind === "marketplace") {
      return {
        fit: "Ready to approach",
        score: 100,
        reason:
          "This is a public assignment listing. Treat it as active demand, then confirm scope, buyer, deadline, and whether WAIMAKERS can own the automation or AI workflow angle."
      };
    }

    return {
      fit: "Ready to approach",
      score: 90,
      reason:
        "This signal shows external buying intent or a concrete operational problem. It is worth qualifying with a specific business-owner hypothesis."
    };
  }

  if (hasInitiative) {
    return {
      fit: "Qualify first",
      score: 74,
      reason:
        "This is a company initiative or partnership signal. Qualify the owner and business problem before pitching a specific WAIMAKERS offer."
    };
  }

  if (isGenericHiring || signal.sourceKind === "jobs") {
    return {
      fit: "Weak talent signal",
      score: 28,
      reason:
        "This mostly shows internal hiring activity. Treat it as context, not a commercial outreach opportunity."
    };
  }

  return {
    fit: "Qualify first",
    score: 60,
    reason:
      "This mentions AI or automation, but the buyer problem and commercial trigger still need validation before outreach."
  };
}

function applyCommercialScore(score: number, fit: CommercialFit) {
  if (fit === "Ready to approach") {
    return Math.min(98, score + 6);
  }

  if (fit === "Qualify first") {
    return Math.min(82, score);
  }

  return Math.min(62, Math.max(36, score - 24));
}

function strengthFor(score: number): SignalStrength {
  if (score >= 84) {
    return "Hot";
  }

  if (score >= 68) {
    return "Warm";
  }

  return "Watch";
}
