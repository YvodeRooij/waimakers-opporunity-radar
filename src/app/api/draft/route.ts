import { NextResponse } from "next/server";
import { createApproachDraft } from "@/lib/drafts";
import type { Opportunity } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    const opportunity = (await request.json()) as Partial<Opportunity>;

    if (!isDraftableOpportunity(opportunity)) {
      throw new Error("Draft request is missing opportunity context.");
    }

    return NextResponse.json(createApproachDraft(opportunity));
  } catch (error) {
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Could not create the approach draft."
      },
      { status: 400 }
    );
  }
}

function isDraftableOpportunity(
  value: Partial<Opportunity>
): value is Opportunity {
  return Boolean(
    value.id &&
      value.title &&
      value.sourceKind &&
      value.ownerBrief?.qualification &&
      value.ownerBrief?.problem &&
      value.ownerBrief?.timing &&
      value.ownerBrief?.money &&
      value.ownerBrief?.verdict &&
      Array.isArray(value.ownerBrief?.missingInfo) &&
      value.suggestedTool &&
      Array.isArray(value.nextSteps)
  );
}
