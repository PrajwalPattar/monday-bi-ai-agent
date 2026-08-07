"use client";

import { useState } from "react";

export default function Chat() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const [stats, setStats] = useState({
    totalDeals: 0,
    wonDeals: 0,
    openDeals: 0,
    totalRevenue: 0,
    totalWorkOrders: 0,
    completedWorkOrders: 0,
  });

  async function askQuestion() {
    if (!question.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question,
        }),
      });

      const data = await res.json();

      setAnswer(data.answer || data.error);

      if (data.summary) {
        setStats({
          totalDeals: data.summary.totalDeals || 0,
          wonDeals: data.summary.wonDeals || 0,
          openDeals:
            (data.summary.totalDeals || 0) -
            (data.summary.wonDeals || 0),
          totalRevenue:
            data.summary.totalRevenue || 0,
          totalWorkOrders:
            data.summary.totalWorkOrders || 0,
          completedWorkOrders:
            data.summary.completedWorkOrders || 0,
        });
      }
    } catch {
      setAnswer("Something went wrong.");
    }

    setLoading(false);
  }

  const revenueWidth =
    stats.totalRevenue > 0 ? 100 : 5;

  const wonWidth =
    stats.totalDeals > 0
      ? (stats.wonDeals / stats.totalDeals) * 100
      : 0;

  const completedWidth =
    stats.totalWorkOrders > 0
      ? (stats.completedWorkOrders /
          stats.totalWorkOrders) *
        100
      : 0;

  return (
    <div className="min-h-screen bg-gray-100">

      <div className="max-w-7xl mx-auto p-8">

        <h1 className="text-4xl font-bold text-center">
          Monday BI Dashboard
        </h1>

        <p className="text-center text-gray-500 mb-8">
          Business Intelligence Assistant
        </p>

        {/* KPI Cards */}

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">

          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-500 text-sm">
              Deals
            </p>

            <h2 className="text-3xl font-bold">
              {stats.totalDeals}
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-500 text-sm">
              Won
            </p>

            <h2 className="text-3xl font-bold text-green-600">
              {stats.wonDeals}
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-500 text-sm">
              Open
            </p>

            <h2 className="text-3xl font-bold text-orange-500">
              {stats.openDeals}
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-500 text-sm">
              Revenue
            </p>

            <h2 className="text-xl font-bold text-blue-600">
              ₹{stats.totalRevenue.toLocaleString()}
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-500 text-sm">
              Work Orders
            </p>

            <h2 className="text-3xl font-bold">
              {stats.totalWorkOrders}
            </h2>
          </div>

          <div className="bg-white rounded-lg shadow p-4">
            <p className="text-gray-500 text-sm">
              Completed
            </p>

            <h2 className="text-3xl font-bold text-purple-600">
              {stats.completedWorkOrders}
            </h2>
          </div>

        </div>

        {/* Charts */}

        <div className="grid md:grid-cols-3 gap-6 mb-8">

          <div className="bg-white rounded-lg shadow p-5">
            <h3 className="font-semibold mb-4">
              Deal Conversion
            </h3>

            <div className="bg-gray-200 rounded-full h-6">

              <div
                className="bg-green-500 h-6 rounded-full"
                style={{
                  width: `${wonWidth}%`,
                }}
              />

            </div>

            <p className="mt-3">
              {stats.wonDeals} Won /
              {stats.totalDeals} Deals
            </p>
          </div>

          <div className="bg-white rounded-lg shadow p-5">

            <h3 className="font-semibold mb-4">
              Work Orders
            </h3>

            <div className="bg-gray-200 rounded-full h-6">

              <div
                className="bg-purple-500 h-6 rounded-full"
                style={{
                  width: `${completedWidth}%`,
                }}
              />

            </div>

            <p className="mt-3">
              {stats.completedWorkOrders} Completed
            </p>

          </div>

          <div className="bg-white rounded-lg shadow p-5">

            <h3 className="font-semibold mb-4">
              Revenue
            </h3>

            <div className="bg-gray-200 rounded-full h-6">

              <div
                className="bg-blue-500 h-6 rounded-full"
                style={{
                  width: `${revenueWidth}%`,
                }}
              />

            </div>

            <p className="mt-3">
              ₹{stats.totalRevenue.toLocaleString()}
            </p>

          </div>

            </div>

    {/* AI Assistant */}

    <div className="bg-white rounded-lg shadow p-6">

      <h2 className="text-2xl font-bold mb-4">
        Ask Business AI
      </h2>

      <textarea
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Ask a business question..."
        className="w-full border rounded-lg p-4 h-36"
      />

      <div className="flex flex-wrap gap-3 mt-4">

        <button
          onClick={() => setQuestion("How is our pipeline?")}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        >
          Pipeline
        </button>

        <button
          onClick={() => setQuestion("Show work order summary")}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        >
          Work Orders
        </button>

        <button
          onClick={() => setQuestion("Show revenue summary")}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        >
          Revenue
        </button>

        <button
          onClick={() => setQuestion("Business risks")}
          className="bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg"
        >
          Risks
        </button>

      </div>

      <button
        onClick={askQuestion}
        disabled={loading}
        className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg disabled:bg-gray-400"
      >
        {loading ? "Analyzing..." : "Ask AI"}
      </button>

    </div>

    {/* AI Response */}

    {answer && (

      <div className="bg-white rounded-lg shadow p-6 mt-8">

        <h2 className="text-2xl font-bold mb-5">
          AI Business Report
        </h2>

        <div className="border-l-4 border-blue-500 pl-4 whitespace-pre-wrap leading-8 text-gray-800">
          {answer}
        </div>

      </div>

    )}

  </div>

</div>

);
}
        