import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY!,
});

export async function askBusinessAI(
  question: string,
  businessData: any,
  workOrderData: any
) {
  const summary = businessData?.summary ?? {};

  const deals = Array.isArray(businessData?.deals)
    ? businessData.deals.slice(0, 10)
    : [];

  const workOrders = Array.isArray(workOrderData?.workOrders)
    ? workOrderData.workOrders.slice(0, 10)
    : [];

  const prompt = `
You are an expert Business Intelligence Analyst.

====================
BUSINESS SUMMARY
====================

${JSON.stringify(summary, null, 2)}

====================
DEALS
====================

${JSON.stringify(deals, null, 2)}

====================
WORK ORDERS
====================

${JSON.stringify(workOrders, null, 2)}

====================
QUESTION
====================

${question}

Instructions:

- Answer ONLY using the supplied data.
- Never say "No data available" if summary, deals or work orders are provided.
- Use the Business Summary first.
- Mention numbers whenever possible.

Return in this format:

Executive Summary

Key Metrics

Insights

Risks

Recommendations
`;

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    temperature: 0.2,
    max_completion_tokens: 500,
    messages: [
      {
        role: "system",
        content:
          "You are a senior Business Intelligence Analyst.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return (
    completion.choices[0]?.message?.content ??
    "No response generated."
  );
}