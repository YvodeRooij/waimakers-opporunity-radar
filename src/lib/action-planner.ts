import { createApproachDraft } from "@/lib/drafts";
import type {
  ConfidenceLevel,
  Opportunity,
  OpportunityAction,
  OwnerQualification
} from "@/lib/types";

const qualificationWeight: Record<OwnerQualification, number> = {
  "Ready to contact": 5,
  "Bid/no-bid needed": 4,
  "Qualify first": 3,
  "Partner/pass check": 2,
  "Monitor only": 0
};

const confidenceWeight: Record<ConfidenceLevel, number> = {
  High: 3,
  Medium: 2,
  Low: 1
};

export function createActionQueue(
  opportunities: Opportunity[]
): OpportunityAction[] {
  return opportunities
    .filter(isActionable)
    .filter((opportunity) => opportunity.score >= 68)
    .sort(
      (a, b) =>
        qualificationWeight[b.ownerBrief.qualification] -
          qualificationWeight[a.ownerBrief.qualification] ||
        confidenceWeight[b.ownerBrief.confidence] -
          confidenceWeight[a.ownerBrief.confidence] ||
        b.commercialScore - a.commercialScore ||
        b.score - a.score
    )
    .slice(0, 8)
    .map((opportunity, index) => {
      const draft = createApproachDraft(opportunity);

      return {
        id: `action-${opportunity.id}`,
        opportunityId: opportunity.id,
        priority: index + 1,
        title: opportunity.title,
        rationale: actionRationale(opportunity),
        firstStep: opportunity.firstMove,
        draft
      };
    });
}

function isActionable(opportunity: Opportunity) {
  if (
    opportunity.sourceIntent === "waimakers-reference" ||
    opportunity.ownerBrief.qualification === "Monitor only" ||
    opportunity.commercialFit === "Weak talent signal"
  ) {
    return false;
  }

  if (opportunity.url.includes("ted.europa.eu/en/search/result")) {
    return false;
  }

  if (
    (opportunity.sourceKind === "search" || opportunity.sourceKind === "news") &&
    (opportunity.ownerBrief.confidence === "Low" ||
      opportunity.ownerBrief.buyer.includes("not captured"))
  ) {
    return false;
  }

  return true;
}

function actionRationale(opportunity: Opportunity) {
  const blocker = opportunity.ownerBrief.missingInfo[0];

  return [
    opportunity.ownerBrief.qualification,
    opportunity.ownerBrief.confidence,
    opportunity.ownerBrief.verdict,
    blocker ? `First gap: ${blocker}.` : "No major gap captured."
  ].join(" / ");
}
