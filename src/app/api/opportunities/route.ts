import { NextResponse } from "next/server";
import { collectOpportunities } from "@/lib/opportunity-fetcher";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

export async function GET() {
  try {
    const result = await collectOpportunities();
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "no-store"
      }
    });
  } catch (error) {
    return NextResponse.json(
      {
        generatedAt: new Date().toISOString(),
        opportunities: [],
        actions: [],
        sources: [],
        warnings: [
          error instanceof Error
            ? error.message
            : "Unknown error while collecting opportunities."
        ]
      },
      { status: 500 }
    );
  }
}
