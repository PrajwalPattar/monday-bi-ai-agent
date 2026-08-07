import { NextResponse } from "next/server";
import { fetchDeals, fetchWorkOrders } from "@/lib/monday";
import { cleanBoardData } from "@/lib/cleanData";
import { askBusinessAI } from "@/lib/openai";

export async function GET() {
  try {
    const deals = cleanBoardData(await fetchDeals());
    const workOrders = cleanBoardData(await fetchWorkOrders());

    const answer = await askBusinessAI(
      `Generate a leadership update with:
      Executive Summary,
      Revenue,
      Pipeline,
      Sector Performance,
      Operational Risks,
      Delayed Projects,
      Data Quality Notes.`,
      deals,
      workOrders
    );

    return NextResponse.json({
      report: answer,
    });

  } catch (error: any) {
    return NextResponse.json(
      {
        error: error.message,
      },
      {
        status: 500,
      }
    );
  }
}