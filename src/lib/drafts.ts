import type { ApproachDraft, Opportunity } from "@/lib/types";

export function createApproachDraft(opportunity: Opportunity): ApproachDraft {
  if (opportunity.sourceKind === "tenders") {
    return createProcurementDraft(opportunity);
  }

  if (opportunity.ownerBrief.qualification !== "Ready to contact") {
    return createQualificationDraft(opportunity);
  }

  return createOutreachDraft(opportunity);
}

function createProcurementDraft(opportunity: Opportunity): ApproachDraft {
  return {
    opportunityId: opportunity.id,
    mode: "procurement",
    subject: `Bid/no-bid note: ${opportunity.title}`,
    email: [
      `Internal WAIMAKERS note for ${opportunity.title}`,
      "",
      `Buyer: ${opportunity.ownerBrief.buyer}`,
      `Problem: ${opportunity.ownerBrief.problem}`,
      `Timing: ${opportunity.ownerBrief.timing}`,
      `Money/value: ${opportunity.ownerBrief.money}`,
      "",
      "Recommended stance:",
      opportunity.ownerBrief.verdict,
      "",
      "Do not contact the buyer outside the official procurement route. Use the public notice, TenderNed Q&A, and any clarification process."
    ].join("\n"),
    plan: [
      "Open the official notice and capture buyer, deadline, contract value, award criteria, and eligibility.",
      "Decide prime, partner, or pass based on whether services/adoption/implementation work is really in scope.",
      "List the questions WAIMAKERS must answer before investing bid time.",
      "Identify one credible partner if the scope is industrial automation, platform supply, or infrastructure-heavy.",
      "Write a one-page bid/no-bid view with assumptions, risks, and the WAIMAKERS angle.",
      ...opportunity.nextSteps
    ]
  };
}

function createQualificationDraft(opportunity: Opportunity): ApproachDraft {
  const gaps = opportunity.ownerBrief.missingInfo.length
    ? opportunity.ownerBrief.missingInfo.join("; ")
    : "buyer, value, timing, and route to decision";

  return {
    opportunityId: opportunity.id,
    mode: "qualification",
    subject: `Qualification note: ${opportunity.title}`,
    email: [
      `Internal WAIMAKERS qualification note for ${opportunity.title}`,
      "",
      `Why it matters: ${opportunity.ownerBrief.problem}`,
      `Current read: ${opportunity.ownerBrief.verdict}`,
      "",
      `Missing before outreach: ${gaps}.`,
      "",
      "Suggested first move:",
      opportunity.firstMove
    ].join("\n"),
    plan: [
      "Open the source and confirm the buyer, scope, timing, value, and route to contact.",
      `Resolve the first missing item: ${opportunity.ownerBrief.missingInfo[0] ?? "decision owner"}.`,
      "Check whether WAIMAKERS can sell a team outcome, not only fill an individual role.",
      `If fit holds, anchor the message in ${opportunity.suggestedTool}.`,
      ...opportunity.nextSteps
    ]
  };
}

function createOutreachDraft(opportunity: Opportunity): ApproachDraft {
  const subject = `Possible WAIMAKERS fit: ${opportunity.title}`;
  const email = [
    "Hi {{first_name}},",
    "",
    `I saw ${opportunity.title} via ${opportunity.sourceName}. The buyer appears to be ${opportunity.ownerBrief.buyer}.`,
    "",
    `The business problem I would validate first: ${opportunity.ownerBrief.problem}`,
    "",
    `Before spending serious time, I would check timing and value: ${opportunity.ownerBrief.timing} ${opportunity.ownerBrief.money}`,
    "",
    `Owner view: ${opportunity.ownerBrief.verdict}`,
    "",
    "Would a short call next week be useful to see whether this is worth pursuing?",
    "",
    "Best,",
    "{{your_name}}"
  ].join("\n");

  return {
    opportunityId: opportunity.id,
    mode: "outreach",
    subject,
    email,
    plan: [
      "Open the source and confirm the buyer, scope, timing, and route to contact.",
      `Validate the owner problem: ${opportunity.ownerBrief.problem}`,
      `Check missing info: ${opportunity.ownerBrief.missingInfo.join("; ") || "No major gap captured."}.`,
      `Anchor the message in the public signal: ${opportunity.title}.`,
      `Lead with the recommended offer: ${opportunity.suggestedTool}.`,
      `Aim the first conversation at: ${opportunity.stakeholder}.`,
      ...opportunity.nextSteps,
      "Close with one measurable outcome and one clear next decision."
    ]
  };
}
