import { NextRequest, NextResponse } from "next/server";
import { fetchDeals, fetchWorkOrders } from "@/lib/monday";
import { buildBusinessSummary } from "@/lib/analytics";
import { askBusinessAI } from "@/lib/openai";

export async function POST(req: NextRequest) {
  try {
    const { question } = await req.json();

    if (!question) {
      return NextResponse.json(
        {
          error: "Question is required",
        },
        {
          status: 400,
        }
      );
    }

    // Fetch data
    const deals = await fetchDeals();
    const workOrders = await fetchWorkOrders();

    // Build dashboard summary
    const summary = buildBusinessSummary(deals, workOrders);

    console.log("========== SUMMARY ==========");
    console.dir(summary, { depth: null });

    console.log("Deals:", deals.length);
    console.log("Work Orders:", workOrders.length);

    // IMPORTANT: pass summary + deals + workOrders
    const answer = await askBusinessAI(
      question,
      {
        summary,
        deals,
      },
      {
        workOrders,
      }
    );

    return NextResponse.json({
      answer,
      summary,
    });

  } catch (error: any) {
    console.error(error);

    return NextResponse.json(
      {
        error: error.message || "Internal Server Error",
      },
      {
        status: 500,
      }
    );
  }
}