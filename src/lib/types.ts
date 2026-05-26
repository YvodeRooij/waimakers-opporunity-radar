export type SourceKind =
  | "careers"
  | "company"
  | "jobs"
  | "marketplace"
  | "news"
  | "reference"
  | "search"
  | "tenders"
  | "tools";

export type SourceIntent =
  | "direct-demand"
  | "hiring-signal"
  | "market-intel"
  | "partner-signal"
  | "waimakers-reference";

export type OpportunityCategory =
  | "Talent signal"
  | "AI adoption"
  | "Automation"
  | "Knowledge work"
  | "Commercial efficiency"
  | "Content operations"
  | "Partnership"
  | "Tender/RFP"
  | "Data & governance"
  | "Tool radar";

export type WaimakersPillar = "Learn" | "Lead" | "Make";

export type SignalStrength = "Watch" | "Warm" | "Hot";

export type CommercialFit =
  | "Ready to approach"
  | "Qualify first"
  | "Weak talent signal";

export type SignalProvenance = "live" | "seed" | "fallback";

export type SourceStatus = "live" | "fallback" | "empty" | "failed";

export type OwnerQualification =
  | "Ready to contact"
  | "Bid/no-bid needed"
  | "Qualify first"
  | "Partner/pass check"
  | "Monitor only";

export type ConfidenceLevel = "High" | "Medium" | "Low";

export type SourceConfig = {
  id: string;
  name: string;
  url: string;
  kind: SourceKind;
  intent: SourceIntent;
  description: string;
  keywords: string[];
  priority: number;
  maxSignals?: number;
  seedUrls?: string[];
};

export type RawSignal = {
  id: string;
  sourceId: string;
  sourceName: string;
  sourceUrl: string;
  sourceKind: SourceKind;
  sourceIntent: SourceIntent;
  sourcePriority: number;
  title: string;
  summary: string;
  url: string;
  evidence: string[];
  provenance: SignalProvenance;
  lastVerifiedAt: string;
};

export type Opportunity = RawSignal & {
  category: OpportunityCategory;
  pillar: WaimakersPillar;
  score: number;
  urgency: "Low" | "Medium" | "High";
  signalStrength: SignalStrength;
  commercialFit: CommercialFit;
  commercialScore: number;
  commercialReason: string;
  dealMotion: string;
  stakeholder: string;
  reasonToAct: string;
  fitReason: string;
  suggestedTool: string;
  suggestedToolUrl: string;
  tags: string[];
  firstMove: string;
  nextSteps: string[];
  ownerBrief: OwnerBrief;
};

export type OwnerBrief = {
  qualification: OwnerQualification;
  confidence: ConfidenceLevel;
  buyer: string;
  problem: string;
  timing: string;
  money: string;
  verdict: string;
  missingInfo: string[];
};

export type CollectionResult = {
  generatedAt: string;
  opportunities: Opportunity[];
  actions: OpportunityAction[];
  sources: Array<
    SourceConfig & {
      status: SourceStatus;
      count: number;
      liveCount: number;
      fallbackCount: number;
      error?: string;
    }
  >;
  warnings: string[];
};

export type ApproachDraft = {
  opportunityId: string;
  mode: "outreach" | "qualification" | "procurement";
  subject: string;
  email: string;
  plan: string[];
};

export type OpportunityAction = {
  id: string;
  opportunityId: string;
  priority: number;
  title: string;
  rationale: string;
  firstStep: string;
  draft: ApproachDraft;
};
