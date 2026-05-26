import * as cheerio from "cheerio";
import { createActionQueue } from "@/lib/action-planner";
import { classifySignal } from "@/lib/classifier";
import { getServerEnv } from "@/lib/env";
import { fallbackSignals, sources } from "@/lib/source-config";
import type {
  CollectionResult,
  Opportunity,
  RawSignal,
  SignalProvenance,
  SourceConfig
} from "@/lib/types";

const userAgent =
  "Mozilla/5.0 (compatible; WAIMAKERSOpportunityRadar/0.2; +https://www.waimakers.com)";

const selectorByKind: Record<SourceConfig["kind"], string> = {
  careers: "a, h1, h2, h3",
  company: "a, h1, h2, h3, p",
  jobs: "a, h1, h2, h3, article, li",
  marketplace: "a, h1, h2, h3, article, li",
  news: "a, h1, h2, h3, article",
  reference: "a, h1, h2, h3, p",
  search: "a, h1, h2, h3, article, li, p",
  tenders: "a, h1, h2, h3, article, li, p",
  tools: "a"
};

const baseKeywordsByKind: Record<SourceConfig["kind"], string[]> = {
  careers: [
    "assistant",
    "manager",
    "student",
    "business development",
    "operations",
    "finance",
    "freelance",
    "vacancies"
  ],
  company: [
    "private equity",
    "corporates",
    "scale-ups",
    "strategy",
    "project",
    "clients",
    "automation",
    "ai",
    "workflow"
  ],
  jobs: [
    "ai",
    "automation",
    "data",
    "engineer",
    "consultant",
    "analist",
    "architect",
    "genai",
    "machine learning"
  ],
  marketplace: [
    "opdracht",
    "assignment",
    "ai",
    "automation",
    "rpa",
    "data scientist",
    "document intelligence",
    "compliance",
    "genai"
  ],
  news: [
    "ai",
    "automation",
    "launch",
    "implementation",
    "partnership",
    "digital transformation"
  ],
  search: [
    "ai",
    "automation",
    "automatisering",
    "genai",
    "rpa",
    "workflow",
    "opdracht",
    "tender",
    "vacature",
    "engineer",
    "implementation"
  ],
  reference: [
    "automation",
    "agents",
    "workflow",
    "knowledge",
    "implementation",
    "tools",
    "lead",
    "make",
    "learn"
  ],
  tenders: [
    "tender",
    "aanbesteding",
    "opdracht",
    "publicatie",
    "ai",
    "kunstmatige intelligentie",
    "automation",
    "automatisering",
    "implementatie",
    "advies",
    "data"
  ],
  tools: [
    "chatgpt",
    "claude",
    "copilot",
    "perplexity",
    "n8n",
    "zapier",
    "cursor",
    "make.com",
    "lovable"
  ]
};

export async function collectOpportunities(): Promise<CollectionResult> {
  const warnings: string[] = [];
  const fetched = await Promise.all(
    sources.map(async (source) => {
      const fallback = fallbackFor(source.id);

      try {
        const signals = await fetchSourceSignals(source);

        if (signals.length > 0) {
          return {
            source,
            signals,
            status: "live" as const,
            error: undefined
          };
        }

        if (fallback.length > 0) {
          warnings.push(`${source.name}: no live signals, using fallback.`);

          return {
            source,
            signals: fallback,
            status: "fallback" as const,
            error: "No live signals returned."
          };
        }

        return {
          source,
          signals: [],
          status: "empty" as const,
          error: "No matching live signals."
        };
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "unknown fetch error";

        if (fallback.length === 0) {
          warnings.push(`${source.name}: ${message}`);

          return {
            source,
            signals: [],
            status: "failed" as const,
            error: message
          };
        }

        warnings.push(`${source.name}: ${message}; using fallback.`);

        return {
          source,
          signals: fallback,
          status: "fallback" as const,
          error: message
        };
      }
    })
  );
  const liveDiscovery = await fetchLiveDiscovery(warnings);
  const allFetched =
    liveDiscovery.length > 0 ? [...liveDiscovery, ...fetched] : fetched;

  const seen = new Set<string>();
  const opportunities = allFetched
    .flatMap((result) => result.signals)
    .map((signal) => classifySignal(signal))
    .sort((a, b) => b.commercialScore - a.commercialScore || b.score - a.score)
    .filter((opportunity) => {
      const key = `${opportunity.sourceId}-${opportunity.title.toLowerCase()}`;
      if (seen.has(key)) {
        return false;
      }
      seen.add(key);
      return true;
    })
    .filter(isCurrentOpportunity)
    .filter(isCommercialOpportunity)
    .slice(0, 42);
  const actions = createActionQueue(opportunities);

  return {
    generatedAt: new Date().toISOString(),
    opportunities,
    actions,
    sources: allFetched.map((result) => ({
      ...result.source,
      status: result.status,
      count: result.signals.length,
      liveCount: result.signals.filter((signal) => signal.provenance !== "fallback")
        .length,
      fallbackCount: result.signals.filter(
        (signal) => signal.provenance === "fallback"
      ).length,
      error: result.error
    })),
    warnings
  };
}

function isCommercialOpportunity(opportunity: Opportunity) {
  return (
    opportunity.commercialFit !== "Weak talent signal" &&
    opportunity.sourceIntent !== "waimakers-reference" &&
    opportunity.sourceIntent !== "hiring-signal" &&
    opportunity.sourceKind !== "careers" &&
    opportunity.commercialScore >= 70
  );
}

function isCurrentOpportunity(opportunity: Opportunity) {
  const text = `${opportunity.title} ${opportunity.summary} ${opportunity.evidence.join(
    " "
  )}`.toLowerCase();
  const staleStatusTerms = [
    "gegunde opdracht",
    "gegund",
    "gesloten",
    "closed",
    "awarded",
    "inschrijven op deze aanbesteding is niet meer mogelijk"
  ];

  if (staleStatusTerms.some((term) => text.includes(term))) {
    return false;
  }

  const now = new Date();
  const closingDate = extractDateAfterLabel(text, [
    "sluitingsdatum",
    "deadline",
    "inschrijven tot",
    "uiterste datum"
  ]);

  if (closingDate && closingDate.getTime() < now.getTime()) {
    return false;
  }

  const publishedDate = extractDateAfterLabel(text, [
    "published",
    "publicatiedatum",
    "gepubliceerd op"
  ]);
  const startDate = extractDateAfterLabel(text, ["start", "aanvang opdracht"]);
  const hasFutureStart = Boolean(startDate && startDate.getTime() > now.getTime());
  const maxTenderAgeDays = 180;

  if (
    opportunity.sourceKind === "tenders" &&
    publishedDate &&
    !hasFutureStart &&
    now.getTime() - publishedDate.getTime() >
      maxTenderAgeDays * 24 * 60 * 60 * 1000
  ) {
    return false;
  }

  return true;
}

function extractDateAfterLabel(text: string, labels: string[]) {
  for (const label of labels) {
    const labelIndex = text.indexOf(label);
    if (labelIndex < 0) {
      continue;
    }

    const window = text.slice(labelIndex, labelIndex + 90);
    const date = parseLooseDate(window);
    if (date) {
      return date;
    }
  }

  return null;
}

function parseLooseDate(value: string) {
  const numeric = value.match(/\b(\d{1,2})[-/](\d{1,2})[-/](\d{4})\b/);
  if (numeric) {
    return new Date(Number(numeric[3]), Number(numeric[2]) - 1, Number(numeric[1]));
  }

  const dutchMonth = value.match(
    /\b(\d{1,2})\s+(jan|feb|mrt|apr|mei|jun|jul|aug|sep|okt|nov|dec)\.?\s+(\d{4})\b/i
  );

  if (dutchMonth) {
    const months: Record<string, number> = {
      jan: 0,
      feb: 1,
      mrt: 2,
      apr: 3,
      mei: 4,
      jun: 5,
      jul: 6,
      aug: 7,
      sep: 8,
      okt: 9,
      nov: 10,
      dec: 11
    };

    return new Date(
      Number(dutchMonth[3]),
      months[dutchMonth[2].toLowerCase()],
      Number(dutchMonth[1])
    );
  }

  const iso = value.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (iso) {
    return new Date(Number(iso[1]), Number(iso[2]) - 1, Number(iso[3]));
  }

  return null;
}

async function fetchLiveDiscovery(warnings: string[]) {
  const exaKey = getServerEnv("EXA_API_KEY");
  if (!exaKey) {
    return [];
  }

  const source: SourceConfig = {
    id: "exa-live-discovery",
    name: "Exa live discovery",
    url: "https://exa.ai",
    kind: "search",
    intent: "direct-demand",
    description:
      "Live Exa search for companies, assignments, tenders, and news showing AI or automation demand in the Netherlands.",
    keywords: baseKeywordsByKind.search,
    priority: 98,
    maxSignals: 14
  };
  const queries = [
    {
      query:
        'Nederland freelance opdracht AI automatisering RPA workflow procesautomatisering implementatie 2026',
      includeDomains: ["freelance.nl"]
    },
    {
      query:
        'Nederland aanbesteding kunstmatige intelligentie automatisering data workflow implementatie 2026',
      includeDomains: ["tenderned.nl", "ted.europa.eu"]
    },
    {
      query:
        'Dutch company AI automation partnership implementation efficiency workflow launch agreement 2026',
      includeDomains: [
        "computable.nl",
        "emerce.nl",
        "mtsprout.nl",
        "fd.nl"
      ]
    }
  ];

  try {
    const settled = await Promise.allSettled(
      queries.map((query, queryIndex) =>
        fetchExaQuery(source, exaKey, query.query, query.includeDomains, queryIndex)
      )
    );
    const signals = dedupeRawSignals(
      settled.flatMap((result) =>
        result.status === "fulfilled" ? result.value : []
      )
    ).slice(0, source.maxSignals);

    if (signals.length === 0) {
      warnings.push("Exa live discovery returned no usable opportunity results.");
    }

    return [
      {
        source,
        signals,
        status: signals.length > 0 ? ("live" as const) : ("empty" as const),
        error:
          signals.length > 0
            ? undefined
            : "Exa returned no usable opportunity results."
      }
    ];
  } catch (error) {
    warnings.push(
      `Exa live discovery: ${
        error instanceof Error ? error.message : "unknown search error"
      }`
    );
    return [];
  }
}

async function fetchExaQuery(
  source: SourceConfig,
  apiKey: string,
  query: string,
  includeDomains: string[],
  queryIndex: number
): Promise<RawSignal[]> {
  const response = await fetch("https://api.exa.ai/search", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-api-key": apiKey
    },
    body: JSON.stringify({
      query,
      type: "auto",
      numResults: 7,
      includeDomains,
      contents: {
        highlights: {
          query:
            "Find commercial buying intent: buyer, company problem, assignment, tender, partner agreement, implementation project, efficiency goal, timeline, budget signal, and evidence of demand. Prefer external opportunities over ordinary employee job postings.",
          maxCharacters: 650
        },
        summary: {
          query:
            "Summarize the concrete commercial opportunity and why WAIMAKERS could approach it. Ignore generic internal hiring unless it reveals a business problem, external assignment, RFP, or implementation partner need."
        }
      }
    }),
    signal: AbortSignal.timeout(14000)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const payload = (await response.json()) as {
    results?: Array<{
      title?: string;
      url?: string;
      publishedDate?: string;
      author?: string;
      summary?: string;
      highlights?: string[];
      text?: string;
    }>;
  };

  return (payload.results ?? [])
    .map((result, index) => {
      const title = cleanPageTitle(result.title ?? "");
      const url = result.url ?? "";
      const rawEvidenceText = [title, ...(result.highlights ?? [])]
        .map(normalizeWhitespace)
        .join(" ");
      const evidence = [
        result.summary ?? "",
        ...(result.highlights ?? []),
        result.publishedDate ? `Published: ${result.publishedDate}` : "",
        result.author ? `Author/source: ${result.author}` : ""
      ]
        .map(normalizeWhitespace)
        .filter(Boolean);
      const summary =
        evidence[0] ||
        "Live Exa search result indicating possible AI, automation, tender, assignment, or hiring demand.";

      if (
        !url ||
        !isGoodListingTitle(title) ||
        !isCommercialSearchUrl(url) ||
        !looksCommercialOpportunityLike(title, rawEvidenceText, url)
      ) {
        return null;
      }

      return toSignal({
        source,
        index: queryIndex * 100 + index,
        title,
        summary,
        url,
        evidence,
        provenance: "live"
      });
    })
    .filter((signal): signal is RawSignal => Boolean(signal));
}

async function fetchSourceSignals(source: SourceConfig): Promise<RawSignal[]> {
  if (source.seedUrls?.length) {
    return fetchSeedSignals(source);
  }

  const response = await fetch(source.url, {
    headers: {
      "User-Agent": userAgent,
      Accept: "text/html,application/xhtml+xml"
    },
    next: { revalidate: 0 },
    signal: AbortSignal.timeout(9000)
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const html = await response.text();

  if (source.kind === "news" && looksLikeRss(html)) {
    return extractRssSignals(html, source);
  }

  const $ = cheerio.load(html);

  return extractKeywordSignals($, source);
}

async function fetchSeedSignals(source: SourceConfig): Promise<RawSignal[]> {
  const settled = await Promise.allSettled(
    (source.seedUrls ?? []).map(async (url, index) => {
      const response = await fetch(url, {
        headers: {
          "User-Agent": userAgent,
          Accept: "text/html,application/xhtml+xml"
        },
        next: { revalidate: 0 },
        signal: AbortSignal.timeout(9000)
      });

      if (!response.ok) {
        throw new Error(`${url}: HTTP ${response.status}`);
      }

      const html = await response.text();
      const $ = cheerio.load(html);
      return extractDetailSignal($, source, url, index);
    })
  );

  return settled
    .flatMap((result) =>
      result.status === "fulfilled" && result.value ? [result.value] : []
    )
    .filter(Boolean);
}

function extractDetailSignal(
  $: cheerio.CheerioAPI,
  source: SourceConfig,
  url: string,
  index: number
): RawSignal | null {
  const text = normalizeWhitespace($("body").text());
  const title = cleanPageTitle($("title").text());

  if (source.id === "freelance-ai") {
    const status = matchText(text, /Status:\s*([A-Za-z]+)/);
    if (status && !["Gepubliceerd", "Open"].includes(status)) {
      return null;
    }

    const date = matchText(text, /Publicatiedatum:\s*([0-9-]+)/);
    const fte = matchText(text, /FTE:\s*([^O]+?)\s*Opdrachtomschrijving/);
    const description = excerptAfter(text, "Opdrachtomschrijving", 520);

    return toSignal({
      source,
      index,
      title,
      summary:
        description ||
        "Published Freelance.nl assignment around AI, automation, RPA, data, or workflow implementation.",
      url,
      evidence: [
        status ? `Status: ${status}` : "",
        date ? `Publicatiedatum: ${date}` : "",
        fte ? `FTE: ${fte}` : "",
        description
      ].filter(Boolean),
      provenance: "seed"
    });
  }

  const description = text.slice(0, 520);
  if (!isGoodListingTitle(title)) {
    return null;
  }

  return toSignal({
    source,
    index,
    title,
    summary: description,
    url,
    evidence: [description],
    provenance: "seed"
  });
}

function extractRssSignals(xml: string, source: SourceConfig): RawSignal[] {
  const $ = cheerio.load(xml, { xmlMode: true });
  const keywords = Array.from(
    new Set([...baseKeywordsByKind[source.kind], ...source.keywords])
  );
  const signals: RawSignal[] = [];

  $("item").each((index, element) => {
    if (signals.length >= (source.maxSignals ?? 8)) {
      return;
    }

    const item = $(element);
    const title = cleanNewsTitle(item.find("title").text());
    const link = item.find("link").text();
    const description = normalizeWhitespace(
      item.find("description").text().replace(/<[^>]+>/g, " ")
    );
    const haystack = `${title} ${description}`.toLowerCase();
    const hits = keywords.filter((keyword) =>
      haystack.includes(keyword.toLowerCase())
    );

    if (!isGoodListingTitle(title) || hits.length === 0) {
      return;
    }

    signals.push(
      toSignal({
        source,
        index,
        title,
        summary:
          description ||
          "Fresh market signal from Google News around AI, GenAI, automation, or digital transformation in the Netherlands.",
        url: link || source.url,
        evidence: [
          item.find("source").text()
            ? `Publisher: ${item.find("source").text()}`
            : "",
          item.find("pubDate").text()
            ? `Published: ${item.find("pubDate").text()}`
            : "",
          hits.length ? `Matched: ${hits.join(", ")}` : ""
        ].filter(Boolean),
        provenance: "live"
      })
    );
  });

  return signals;
}

function extractKeywordSignals(
  $: cheerio.CheerioAPI,
  source: SourceConfig
): RawSignal[] {
  const keywords = Array.from(
    new Set([...baseKeywordsByKind[source.kind], ...source.keywords])
  );
  const selector = selectorByKind[source.kind];
  const candidates = collectTextItems($, selector)
    .map((item) => ({
      ...item,
      hits: keywords.filter((keyword) =>
        item.text.toLowerCase().includes(keyword.toLowerCase())
      )
    }))
    .filter((item) => item.hits.length > 0)
    .filter((item) => isGoodListingTitle(makeTitle(item.text, source.kind)))
    .filter((item) => isRelevantUrlForSource(source, item.href))
    .sort((a, b) => b.hits.length - a.hits.length)
    .slice(0, source.maxSignals ?? 8);

  return candidates.map((item, index) =>
    toSignal({
      source,
      index,
      title: makeTitle(item.text, source.kind),
      summary: summaryFor(source, item.hits),
      url: item.href ? resolveUrl(source.url, item.href) : source.url,
      evidence: [
        item.text,
        item.hits.length > 0 ? `Matched: ${item.hits.join(", ")}` : ""
      ].filter(Boolean),
      provenance: "live"
    })
  );
}

function collectTextItems($: cheerio.CheerioAPI, selector: string) {
  const seen = new Set<string>();
  const items: Array<{ text: string; href?: string }> = [];

  $(selector).each((_, element) => {
    const text = normalizeWhitespace($(element).text());
    if (text.length < 4 || text.length > 260 || seen.has(text)) {
      return;
    }

    seen.add(text);
    items.push({
      text,
      href: $(element).attr("href")
    });
  });

  return items;
}

function dedupeRawSignals(signals: RawSignal[]) {
  const seen = new Set<string>();

  return signals.filter((signal) => {
    const key = `${signal.sourceId}-${signal.title.toLowerCase()}-${signal.url}`;
    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  });
}

function toSignal({
  source,
  index,
  title,
  summary,
  url,
  evidence,
  provenance
}: {
  source: SourceConfig;
  index: number;
  title: string;
  summary: string;
  url: string;
  evidence: string[];
  provenance: SignalProvenance;
}): RawSignal {
  return {
    id: `${source.id}-${slugify(title)}-${index}`,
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
    provenance,
    lastVerifiedAt: new Date().toISOString()
  };
}

function fallbackFor(sourceId: string) {
  return fallbackSignals.filter((signal) => signal.sourceId === sourceId);
}

function summaryFor(source: SourceConfig, hits: string[]) {
  const hitText = hits.slice(0, 3).join(", ");

  if (source.kind === "tenders") {
    return `Public procurement demand signal for WAIMAKERS. Review as an RFP, market-consultation, or bid-partner opportunity${hitText ? ` around ${hitText}` : ""}.`;
  }

  if (source.kind === "marketplace") {
    return `Interim assignment signal. Useful for spotting near-term AI, automation, RPA, document, or compliance work${hitText ? ` around ${hitText}` : ""}.`;
  }

  if (source.kind === "jobs" || source.kind === "careers") {
    return `Hiring signal. A team recruiting for this capability may need enablement, workflow prototypes, delivery support, or governance${hitText ? ` around ${hitText}` : ""}.`;
  }

  if (source.kind === "tools" || source.kind === "reference") {
    return "WAIMAKERS reference signal. Use it to match the opportunity to a relevant tool, sprint, or Make proposition.";
  }

  return `Business-development signal found on the page${hitText ? ` around ${hitText}` : ""}. Review as a possible conversation starter.`;
}

function makeTitle(value: string, kind: SourceConfig["kind"]) {
  const firstSentence = normalizeWhitespace(value).split(/[.|]/)[0];
  const title =
    kind === "tools"
      ? firstSentence.split(" ").slice(0, 5).join(" ")
      : firstSentence;

  return title.length > 86 ? `${title.slice(0, 83)}...` : title;
}

function cleanPageTitle(value: string) {
  return normalizeWhitespace(value)
    .replace(/\s*\|\s*.*$/g, "")
    .replace(/\s*-\s*Freelance\.nl$/i, "");
}

function cleanNewsTitle(value: string) {
  return normalizeWhitespace(value).replace(/\s+-\s+[^-]{2,80}$/g, "");
}

function isGoodListingTitle(title: string) {
  const normalized = title.toLowerCase();
  const badFragments = [
    "voor freelancers",
    "voor organisaties",
    "alle opdrachten",
    "terug naar",
    "wat is het verschil",
    "wat zijn voorbeelden",
    "welke bedrijven",
    "vind jouw",
    "aankondigingen",
    "fran",
    "de mooiste",
    "cookie",
    "privacy",
    "contact",
    "pages",
    "account deactivated"
  ];

  return (
    title.length >= 8 &&
    title.length <= 110 &&
    !badFragments.some((fragment) => normalized.includes(fragment))
  );
}

function looksCommercialOpportunityLike(title: string, summary: string, url: string) {
  const haystack = `${title} ${summary}`.toLowerCase();
  const normalizedUrl = url.toLowerCase();
  const domainSignals = [
    "ai",
    "artificial intelligence",
    "kunstmatige intelligentie",
    "genai",
    "llm",
    "machine learning",
    "automation",
    "automatisering",
    "procesautomatisering",
    "rpa",
    "workflow",
    "data",
    "digital transformation",
    "digitale transformatie"
  ];
  const demandSignals = [
    "assignment",
    "contract",
    "opdracht",
    "tender",
    "aanbesteding",
    "consultant",
    "specialist",
    "raamovereenkomst",
    "zoekt",
    "published",
    "publicatiedatum",
    "lanceert",
    "overeenkomst",
    "schaalt"
  ];
  const problemSignals = [
    "manual",
    "handmatig",
    "foutgevoelig",
    "effici",
    "kosten",
    "besparing",
    "schaalbaarheid",
    "implementation partner",
    "automatiseringspartner"
  ];
  const genericHiring =
    (normalizedUrl.includes("vacaturebank") ||
      haystack.includes("jobs at") ||
      haystack.includes("vacature") ||
      haystack.includes("hiring")) &&
    !haystack.includes("interim") &&
    !haystack.includes("opdracht") &&
    !problemSignals.some((signal) => haystack.includes(signal));

  if (genericHiring) {
    return false;
  }

  return (
    domainSignals.some((signal) => includesSignal(haystack, signal)) &&
    (demandSignals.some((signal) => includesSignal(haystack, signal)) ||
      problemSignals.some((signal) => includesSignal(haystack, signal)))
  );
}

function isCommercialSearchUrl(url: string) {
  const normalized = url.toLowerCase();
  const blockedFragments = [
    "helpcenter.",
    "/help",
    "/start-met",
    "/blog/",
    "/kennisbank",
    "/category/",
    "/tag/"
  ];

  if (blockedFragments.some((fragment) => normalized.includes(fragment))) {
    return false;
  }

  if (normalized.includes("freelance.nl")) {
    return normalized.includes("/opdracht/");
  }

  return true;
}

function includesSignal(haystack: string, signal: string) {
  if (signal.length <= 4 || /^[a-z0-9]+$/i.test(signal)) {
    return new RegExp(`(^|[^a-z0-9])${escapeRegExp(signal)}([^a-z0-9]|$)`, "i").test(
      haystack
    );
  }

  return haystack.includes(signal);
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function isRelevantUrlForSource(source: SourceConfig, href?: string) {
  if (!href) {
    return source.kind === "reference" || source.kind === "tools";
  }

  if (source.id === "freelance-ai") {
    return href.includes("/opdracht/");
  }

  if (source.id === "vacaturebank-ai") {
    return href.includes("/jobs/");
  }

  if (source.kind === "tenders") {
    return /\/aankondigingen\/overzicht\/\d+/.test(href);
  }

  return true;
}

function looksLikeRss(value: string) {
  return value.trim().startsWith("<?xml") || value.includes("<rss");
}

function matchText(value: string, pattern: RegExp) {
  return value.match(pattern)?.[1]?.trim() ?? "";
}

function excerptAfter(value: string, marker: string, length: number) {
  const index = value.indexOf(marker);
  if (index < 0) {
    return "";
  }

  return normalizeWhitespace(value.slice(index + marker.length)).slice(0, length);
}

function normalizeWhitespace(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 60);
}

function resolveUrl(base: string, href: string) {
  try {
    return new URL(href, base).toString();
  } catch {
    return base;
  }
}
