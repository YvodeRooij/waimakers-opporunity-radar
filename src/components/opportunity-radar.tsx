"use client";

import {
  Activity,
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  FileText,
  Filter,
  Flame,
  Globe2,
  ListChecks,
  Mail,
  Mountain,
  Radio,
  RefreshCw,
  Search,
  Sparkles,
  Target
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type {
  ApproachDraft,
  CollectionResult,
  Opportunity,
  OpportunityCategory,
  OwnerQualification,
  SignalProvenance,
  SourceIntent,
  SourceKind,
  WaimakersPillar
} from "@/lib/types";

const categories: Array<"All" | OpportunityCategory> = [
  "All",
  "Automation",
  "AI adoption",
  "Commercial efficiency",
  "Knowledge work",
  "Tender/RFP",
  "Data & governance",
  "Content operations",
  "Partnership"
];

const pillars: Array<"All" | WaimakersPillar> = [
  "All",
  "Learn",
  "Lead",
  "Make"
];

export function OpportunityRadar() {
  const [data, setData] = useState<CollectionResult | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [category, setCategory] =
    useState<(typeof categories)[number]>("All");
  const [pillar, setPillar] = useState<(typeof pillars)[number]>("All");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<ApproachDraft | null>(null);
  const [draftLoading, setDraftLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function loadOpportunities() {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/opportunities", {
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`Opportunity fetch failed (${response.status})`);
      }

      const result = (await response.json()) as CollectionResult;
      setData(result);
      setSelectedId(
        (current) =>
          current ??
          result.actions[0]?.opportunityId ??
          result.opportunities[0]?.id ??
          null
      );
    } catch (fetchError) {
      setError(
        fetchError instanceof Error
          ? fetchError.message
          : "Could not fetch opportunities."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOpportunities();
  }, []);

  const allOpportunities = useMemo(
    () => data?.opportunities ?? [],
    [data?.opportunities]
  );

  const filtered = useMemo(() => {
    const normalized = query.toLowerCase().trim();

    return allOpportunities.filter((opportunity) => {
      const matchesCategory =
        category === "All" || opportunity.category === category;
      const matchesPillar = pillar === "All" || opportunity.pillar === pillar;
      const matchesQuery =
        normalized.length === 0 ||
        [
          opportunity.title,
          opportunity.summary,
          opportunity.sourceName,
          opportunity.sourceKind,
          opportunity.sourceIntent,
          opportunity.provenance,
          opportunity.category,
          opportunity.commercialFit,
          opportunity.commercialReason,
          opportunity.dealMotion,
          opportunity.suggestedTool,
          opportunity.ownerBrief.qualification,
          opportunity.ownerBrief.confidence,
          opportunity.ownerBrief.buyer,
          opportunity.ownerBrief.problem,
          opportunity.ownerBrief.timing,
          opportunity.ownerBrief.money,
          opportunity.ownerBrief.verdict,
          opportunity.ownerBrief.missingInfo.join(" "),
          opportunity.tags.join(" ")
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalized);

      return matchesCategory && matchesPillar && matchesQuery;
    });
  }, [allOpportunities, category, pillar, query]);

  const hasActiveFilters =
    category !== "All" || pillar !== "All" || query.trim().length > 0;
  const selected =
    filtered.find((opportunity) => opportunity.id === selectedId) ??
    filtered[0] ??
    (!hasActiveFilters
      ? allOpportunities.find((opportunity) => opportunity.id === selectedId) ??
        allOpportunities[0]
      : null);
  const visibleDraft = draft?.opportunityId === selected?.id ? draft : null;

  const stats = useMemo(() => {
    const opportunities = data?.opportunities ?? [];
    const sources = data?.sources ?? [];

    return {
      followUps: data?.actions.length ?? 0,
      tenders: opportunities.filter(
        (opportunity) => opportunity.sourceKind === "tenders"
      ).length,
      fallbackSources: sources.filter((source) => source.status === "fallback")
        .length
    };
  }, [data]);

  useEffect(() => {
    setDraft((current) =>
      current?.opportunityId === selected?.id ? current : null
    );
  }, [selected?.id]);

  async function generateDraft(opportunity: Opportunity) {
    setDraftLoading(true);

    try {
      const response = await fetch("/api/draft", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(opportunity)
      });

      if (!response.ok) {
        throw new Error(`Draft failed (${response.status})`);
      }

      const nextDraft = (await response.json()) as ApproachDraft;
      setDraft({
        ...nextDraft,
        opportunityId: nextDraft.opportunityId ?? opportunity.id
      });
    } finally {
      setDraftLoading(false);
    }
  }

  const lastUpdated = data
    ? new Intl.DateTimeFormat("en-NL", {
        dateStyle: "medium",
        timeStyle: "short"
      }).format(new Date(data.generatedAt))
    : "Not loaded";

  return (
    <main className="min-h-screen">
      <section className="hero-band">
        <div className="hero-scrim">
          <nav className="topbar" aria-label="Main">
            <a className="brand" href="https://www.waimakers.com/en">
              <Mountain size={22} aria-hidden="true" />
              <span>WAIMAKERS Radar</span>
            </a>
            <div className="topbar-actions">
              <a href="https://www.waimakers.com/en/resources/ai-tools">
                AI tools
              </a>
              <a href="https://www.waimakers.com/en/what-we-do/make">Make</a>
            </div>
          </nav>

          <div className="hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Opportunity pathfinder</span>
              <h1>Find commercial signals. Shape the first move.</h1>
              <p>
                A WAIMAKERS-style radar for spotting tenders, assignments,
                automation pain, and AI implementation signals, then drafting a
                sharp first outreach.
              </p>
            </div>

            <div className="mission-panel" aria-label="Radar status">
              <div>
                <span>Sources</span>
                <strong>{data?.sources.length ?? 12}</strong>
              </div>
              <div>
                <span>Follow-ups</span>
                <strong>{data ? stats.followUps : "..."}</strong>
              </div>
              <div>
                <span>Tender signals</span>
                <strong>{data ? stats.tenders : "..."}</strong>
              </div>
              <div>
                <span>Updated</span>
                <strong>{lastUpdated}</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="source-dock" aria-label="Source stack">
        <div className="source-dock-inner">
          <div className="source-dock-title">
            <Radio size={18} aria-hidden="true" />
            <span>Source stack</span>
            <strong>
              {data?.sources.length ?? 12} sources / {stats.tenders} tender
              signals
            </strong>
          </div>
          <div className="source-scroll">
            {(data?.sources ?? []).map((source) => (
              <a
                className={`source-chip ${source.status}`}
                href={source.url}
                key={source.id}
                rel="noreferrer"
                target="_blank"
              >
                <span>
                  {sourceKindLabel(source.kind)} / {sourceStatusLabel(source.status)}
                </span>
                <strong>{source.name}</strong>
                <small>
                  {source.count} signals / {source.liveCount} live /{" "}
                  {source.fallbackCount} fallback
                </small>
                {source.error ? <small>{source.error}</small> : null}
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="control-band" aria-label="Opportunity controls">
        <div className="control-inner">
          <div className="searchbox">
            <Search size={18} aria-hidden="true" />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search buyer, tender, assignment, source..."
              aria-label="Search opportunities"
            />
          </div>

          <div className="segmented" aria-label="Filter by pillar">
            {pillars.map((item) => (
              <button
                className={pillar === item ? "active" : ""}
                key={item}
                onClick={() => setPillar(item)}
                type="button"
              >
                {item}
              </button>
            ))}
          </div>

          <div className="select-wrap">
            <Filter size={17} aria-hidden="true" />
            <select
              value={category}
              onChange={(event) =>
                setCategory(event.target.value as typeof category)
              }
              aria-label="Filter by category"
            >
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>

          <button
            className="icon-button"
            type="button"
            onClick={loadOpportunities}
            disabled={loading}
            aria-label="Refresh opportunities"
            title="Refresh opportunities"
          >
            <RefreshCw size={18} aria-hidden="true" />
          </button>
        </div>
      </section>

      {data?.actions.length ? (
        <section className="action-band" aria-label="Recommended actions">
          <div className="action-inner">
            <div className="action-heading">
              <ListChecks size={19} aria-hidden="true" />
              <div>
                <span>Next qualification moves</span>
                <strong>{data.actions.length} reviewed follow-ups</strong>
              </div>
            </div>
            <div className="action-scroll">
              {data.actions.map((action) => (
                <button
                  className="action-card"
                  key={action.id}
                  type="button"
                  onClick={() => {
                    setCategory("All");
                    setPillar("All");
                    setQuery("");
                    setSelectedId(action.opportunityId);
                    setDraft(action.draft);
                  }}
                >
                  <span>Follow-up #{action.priority}</span>
                  <strong>{action.title}</strong>
                  <p>{action.rationale}</p>
                  <small>{action.firstStep}</small>
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="workspace">
        <div className="opportunity-list" aria-label="Opportunity list">
          <div className="section-heading">
            <Compass size={20} aria-hidden="true" />
            <h2>Commercial opportunities</h2>
            <span>{filtered.length}</span>
          </div>

          {error ? (
            <div className="notice error">
              <p>{error}</p>
              <button type="button" onClick={loadOpportunities}>
                Retry scan
              </button>
            </div>
          ) : null}
          {data?.warnings.length ? (
            <p className="notice">
              Some sources used fallback data: {data.warnings.join(" ")}
            </p>
          ) : null}

          {loading ? (
            <div className="loading-state">
              Scanning tenders, assignment platforms, and company signals...
            </div>
          ) : null}

          {!loading && filtered.length === 0 ? (
            <div className="loading-state">
              No matches for these filters. Clear filters or search another
              buyer, source, or topic.
            </div>
          ) : null}

          {filtered.map((opportunity) => (
            <button
              className={`opportunity-card ${
                selected?.id === opportunity.id ? "selected" : ""
              }`}
              key={opportunity.id}
              onClick={() => setSelectedId(opportunity.id)}
              type="button"
            >
              <span className="card-topline">
                <span>{qualificationLabel(opportunity.ownerBrief.qualification)}</span>
                <strong>
                  {opportunity.score}/100
                  <small>{opportunity.ownerBrief.confidence} confidence</small>
                </strong>
              </span>
              <h3>{opportunity.title}</h3>
              <p>{opportunity.summary}</p>
              <span className="tag-row">
                <span>{opportunity.category}</span>
                <span>{sourceKindLabel(opportunity.sourceKind)}</span>
                <span>{provenanceLabel(opportunity.provenance)}</span>
                <span>{opportunity.sourceName}</span>
              </span>
            </button>
          ))}
        </div>

        <aside className="detail-panel" aria-label="Opportunity detail">
          {selected ? (
            <>
              <div className="detail-header">
                <div>
                  <span className="eyebrow">{selected.sourceName}</span>
                  <h2>{selected.title}</h2>
                  <p className="detail-summary">{selected.summary}</p>
                </div>
                <a
                  className="open-link"
                  href={selected.url}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open source item"
                  title="Open source item"
                >
                  <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>

              <section className="owner-brief" aria-label="Owner qualification brief">
                <div className="owner-brief-heading">
                  <span>
                    Owner view / {qualificationLabel(selected.ownerBrief.qualification)} /{" "}
                    {selected.ownerBrief.confidence} confidence
                  </span>
                  <strong>{selected.ownerBrief.verdict}</strong>
                </div>
                <div className="owner-brief-grid">
                  <div>
                    <span>Buyer</span>
                    <p>{selected.ownerBrief.buyer}</p>
                  </div>
                  <div>
                    <span>Problem to solve</span>
                    <p>{selected.ownerBrief.problem}</p>
                  </div>
                  <div>
                    <span>Time pressure</span>
                    <p>{selected.ownerBrief.timing}</p>
                  </div>
                  <div>
                    <span>Money / value</span>
                    <p>{selected.ownerBrief.money}</p>
                  </div>
                  <div>
                    <span>Source freshness</span>
                    <p>
                      {provenanceLabel(selected.provenance)} / verified{" "}
                      {formatVerifiedAt(selected.lastVerifiedAt)}
                    </p>
                  </div>
                </div>
                {selected.ownerBrief.missingInfo.length ? (
                  <div className="missing-info">
                    <span>Find this before spending serious time</span>
                    <ul>
                      {selected.ownerBrief.missingInfo.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>

              <div className="decision-panel" aria-label="Recommended follow-up">
                <div className="decision-card primary">
                  <span>Recommended first move</span>
                  <p>{selected.firstMove}</p>
                </div>
                <div className="decision-card">
                  <span>Best person to follow up</span>
                  <p>{selected.stakeholder}</p>
                </div>
                <div className="decision-card">
                  <span>Timing signal</span>
                  <p>{selected.reasonToAct}</p>
                </div>
              </div>

              <div className="score-strip">
                <Metric
                  label="Priority score"
                  value={`${selected.score}/100 ${priorityLabel(selected.score)}`}
                />
                <Metric
                  label="Owner qualification"
                  value={qualificationLabel(selected.ownerBrief.qualification)}
                />
                <Metric
                  label="Evidence confidence"
                  value={`${selected.ownerBrief.confidence} confidence`}
                />
                <Metric label="Suggested path" value={selected.dealMotion} />
              </div>

              <div className="lead-rail" aria-label="Source context">
                <div>
                  <Flame size={18} aria-hidden="true" />
                  <span>
                    <small>Demand type</small>
                    <strong>{sourceIntentLabel(selected.sourceIntent)}</strong>
                  </span>
                </div>
                <div>
                  <BriefcaseBusiness size={18} aria-hidden="true" />
                  <span>
                    <small>Source type</small>
                    <strong>{sourceKindLabel(selected.sourceKind)}</strong>
                  </span>
                </div>
                <div>
                  <Activity size={18} aria-hidden="true" />
                  <span>
                    <small>Relevant service line</small>
                    <strong>{pillarLabel(selected.pillar)}</strong>
                  </span>
                </div>
                <a href={selected.sourceUrl} target="_blank" rel="noreferrer">
                  <Globe2 size={18} aria-hidden="true" />
                  <span>
                    <small>Source freshness</small>
                    <strong>{provenanceLabel(selected.provenance)}</strong>
                  </span>
                </a>
              </div>

              <div className="evidence">
                <span>What we know</span>
                {selected.evidence.map((item) => (
                  <blockquote key={item}>{item}</blockquote>
                ))}
              </div>

              <div className="insight-block">
                <span>
                  <Target size={17} aria-hidden="true" />
                  Our read
                </span>
                <p>{selected.commercialReason}</p>
              </div>

              <div className="insight-grid">
                <div>
                  <span>Why WAIMAKERS can help</span>
                  <p>{selected.fitReason}</p>
                </div>
                <div>
                  <span>Recommended offer</span>
                  <a
                    href={selected.suggestedToolUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {selected.suggestedTool}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="plan-block">
                <span>
                  <FileText size={17} aria-hidden="true" />
                  Suggested outreach angle
                </span>
                <ol>
                  {selected.nextSteps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <details className="classification-details">
                <summary>Classification details</summary>
                <div className="tag-cloud" aria-label="Topics and signals">
                  {selected.tags.map((tag) => (
                    <span key={tag}>{humanizeTag(tag)}</span>
                  ))}
                </div>
                <dl>
                  <div>
                    <dt>Category</dt>
                    <dd>{selected.category}</dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>{selected.sourceName}</dd>
                  </div>
                  <div>
                    <dt>Suggested path</dt>
                    <dd>{selected.dealMotion}</dd>
                  </div>
                  <div>
                    <dt>Qualification</dt>
                    <dd>{qualificationLabel(selected.ownerBrief.qualification)}</dd>
                  </div>
                  <div>
                    <dt>Source freshness</dt>
                    <dd>{provenanceLabel(selected.provenance)}</dd>
                  </div>
                </dl>
              </details>

              <button
                className="primary-action"
                type="button"
                onClick={() => generateDraft(selected)}
                disabled={draftLoading}
              >
                <Mail size={18} aria-hidden="true" />
                {draftLoading ? "Drafting..." : draftButtonLabel(selected)}
              </button>

              {visibleDraft ? (
                <div className="draft-panel">
                  <span>
                    <Sparkles size={17} aria-hidden="true" />
                    {draftPanelLabel(visibleDraft.mode)}
                  </span>
                  <h3>{visibleDraft.subject}</h3>
                  <pre>{visibleDraft.email}</pre>
                  <ol>
                    {visibleDraft.plan.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              ) : null}
            </>
          ) : (
            <div className="loading-state">Select an opportunity.</div>
          )}
        </aside>
      </section>
    </main>
  );
}

function qualificationLabel(qualification: OwnerQualification) {
  const labels: Record<OwnerQualification, string> = {
    "Ready to contact": "Ready to contact",
    "Bid/no-bid needed": "Bid/no-bid needed",
    "Qualify first": "Qualify first",
    "Partner/pass check": "Partner/pass check",
    "Monitor only": "Monitor only"
  };

  return labels[qualification];
}

function provenanceLabel(provenance: SignalProvenance) {
  const labels: Record<SignalProvenance, string> = {
    live: "Live source",
    seed: "Verified seed",
    fallback: "Fallback data"
  };

  return labels[provenance];
}

function sourceStatusLabel(status: CollectionResult["sources"][number]["status"]) {
  const labels: Record<CollectionResult["sources"][number]["status"], string> = {
    live: "live",
    fallback: "fallback",
    empty: "empty",
    failed: "failed"
  };

  return labels[status];
}

function draftButtonLabel(opportunity: Opportunity) {
  if (opportunity.sourceKind === "tenders") {
    return "Create bid/no-bid note";
  }

  if (opportunity.ownerBrief.qualification !== "Ready to contact") {
    return "Create qualification note";
  }

  return "Draft outreach email and plan";
}

function draftPanelLabel(mode: ApproachDraft["mode"]) {
  const labels: Record<ApproachDraft["mode"], string> = {
    outreach: "Suggested outreach draft",
    procurement: "Procurement note",
    qualification: "Qualification note"
  };

  return labels[mode];
}

function formatVerifiedAt(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat("en-NL", {
    dateStyle: "medium"
  }).format(date);
}

function priorityLabel(score: number) {
  if (score >= 90) {
    return "High priority";
  }

  if (score >= 75) {
    return "Worth qualifying";
  }

  return "Monitor";
}

function sourceIntentLabel(intent: SourceIntent) {
  const labels: Record<SourceIntent, string> = {
    "direct-demand": "Buyer is actively asking",
    "hiring-signal": "Hiring activity",
    "market-intel": "Market signal",
    "partner-signal": "Company signal",
    "waimakers-reference": "WAIMAKERS reference"
  };

  return labels[intent];
}

function sourceKindLabel(kind: SourceKind) {
  const labels: Record<SourceKind, string> = {
    careers: "Careers page",
    company: "Company page",
    jobs: "Job board",
    marketplace: "Assignment platform",
    news: "News source",
    reference: "Reference page",
    search: "Live web result",
    tenders: "Tender platform",
    tools: "Tool directory"
  };

  return labels[kind];
}

function pillarLabel(pillar: WaimakersPillar) {
  const labels: Record<WaimakersPillar, string> = {
    Learn: "Learn: adoption and training",
    Lead: "Lead: strategy and tender support",
    Make: "Make: build and prototype"
  };

  return labels[pillar];
}

function humanizeTag(tag: string) {
  const knownTags: Record<string, string> = {
    "direct-demand": "Active demand",
    "freelance.nl-ai-assignments": "Freelance.nl assignments",
    marketplace: "Assignment platform",
    tenders: "Tender platform",
    search: "Live web result",
    proces: "Process",
    rpa: "RPA",
    llm: "LLM",
    workflowautomatisering: "Workflow automation"
  };

  return (
    knownTags[tag] ??
    tag
      .split("-")
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join(" ")
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}
