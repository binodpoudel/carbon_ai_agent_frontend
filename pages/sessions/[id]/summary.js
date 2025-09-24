import React, { useEffect, useState } from "react";
import { useRouter } from "next/router";
import {
  PieChart, Pie, Cell, Tooltip as RechartsTooltip, Legend as RechartsLegend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, ResponsiveContainer
} from "recharts";

// Custom color palettes
const KPI_COLORS = ["bg-emerald-600", "bg-blue-600", "bg-yellow-500", "bg-fuchsia-600"];
const PIE_COLORS = ["#059669", "#10b981", "#a78bfa"];
const CATEGORY_COLORS = ["#0ea5e9", "#6366f1", "#f59e42", "#ef4444", "#a3e635", "#f472b6"];

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

// Format numbers with commas and decimals
function fmt(n) {
  if (n === undefined || n === null) return "-";
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
}

export default function EmissionsSummaryPage() {
  const router = useRouter();
  const { id } = router.query;

  // State variables
  const [loading, setLoading] = useState(true);
  const [results, setResults] = useState(null);

  // Fetch results from backend
  useEffect(() => {
    if (!id) return;
    setLoading(true);
    fetch(`${API_BASE}/sessions/${id}/results`, { credentials: "include" })
      .then(res => res.json())
      .then(data => {
        setResults(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  // Prepare data for charts/cards
  const kpis = results ? [
    { label: "Total Emissions", value: fmt(results.total_emissions), unit: "kg CO₂e", color: KPI_COLORS[0] },
    { label: "Scope 1", value: fmt(results.scope1), unit: "kg CO₂e", color: KPI_COLORS[1] },
    { label: "Scope 2", value: fmt(results.scope2), unit: "kg CO₂e", color: KPI_COLORS[2] },
    { label: "Scope 3", value: fmt(results.scope3), unit: "kg CO₂e", color: KPI_COLORS[3] },
  ] : [];

  const pieData = results ? [
    { name: "Scope 1", value: results.scope1 },
    { name: "Scope 2", value: results.scope2 },
    { name: "Scope 3", value: results.scope3 },
  ] : [];

  const barData = results?.categories
    ? Object.entries(results.categories).map(([cat, val], i) => ({
        category: cat,
        emissions: val,
        fill: CATEGORY_COLORS[i % CATEGORY_COLORS.length]
      }))
    : [];

  const timelineData = results?.timeline
    ? results.timeline.map(entry => ({
        date: entry.date,
        emissions: entry.emissions
      }))
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex flex-col">
      {/* Header */}
      <header className="w-full py-6 bg-emerald-700 shadow-lg">
        <div className="max-w-5xl mx-auto px-4 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-extrabold text-white tracking-tight drop-shadow-lg">
            Emissions Summary
          </h1>
          <button
            onClick={() => router.push("/")}
            className="bg-white text-emerald-700 px-4 py-2 rounded-lg shadow font-semibold hover:bg-emerald-50 transition-all"
          >
            ← Back to Home
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-5xl mx-auto px-2 py-8">
        {loading ? (
          <div className="flex justify-center items-center py-16 text-emerald-700 text-xl font-bold animate-pulse">
            Loading summary...
          </div>
        ) : !results ? (
          <div className="py-16 text-center text-red-500 font-bold">
            No results found for this session.
          </div>
        ) : (
          <div>
            {/* KPI Cards */}
            <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mb-10">
              {kpis.map((kpi, i) => (
                <div
                  key={kpi.label}
                  className={`flex flex-col justify-center items-center rounded-xl shadow-lg p-6 border border-emerald-100 bg-white hover:scale-105 hover:shadow-2xl transition gap-2`}
                  style={{ borderTopWidth: "4px" }}
                >
                  <div className={`text-lg font-semibold text-gray-500`}>{kpi.label}</div>
                  <div className={`text-2xl md:text-3xl font-extrabold text-emerald-700`}>
                    {kpi.value}
                  </div>
                  <div className="text-sm text-gray-400">{kpi.unit}</div>
                </div>
              ))}
            </section>

            {/* Charts Section */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
              {/* Pie Chart by Scope */}
              <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-emerald-200 transition">
                <div className="text-lg font-bold mb-4 text-emerald-700">Emissions by Scope</div>
                <ResponsiveContainer width="100%" height={280}>
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, value }) => `${name}: ${fmt(value)}`}
                    >
                      {pieData.map((entry, idx) => (
                        <Cell key={entry.name} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip formatter={fmt} />
                    <RechartsLegend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Bar Chart by Category */}
              <div className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center hover:shadow-emerald-200 transition">
                <div className="text-lg font-bold mb-4 text-emerald-700">Emissions by Category</div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="category" />
                    <YAxis />
                    <RechartsTooltip formatter={fmt} />
                    <Bar dataKey="emissions">
                      {barData.map((entry, idx) => (
                        <Cell key={`cell-${idx}`} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Timeline Chart */}
            <section className="bg-white rounded-2xl shadow-md p-6 mb-10 flex flex-col items-center hover:shadow-emerald-200 transition">
              <div className="text-lg font-bold mb-4 text-emerald-700">Emissions Over Time</div>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <RechartsTooltip formatter={fmt} />
                  <Line
                    type="monotone"
                    dataKey="emissions"
                    stroke="#059669"
                    strokeWidth={3}
                    dot={{ r: 4, stroke: "#059669", strokeWidth: 2, fill: "#fff" }}
                    activeDot={{ r: 7, fill: "#059669" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full py-4 text-center text-emerald-900 text-sm mt-8 border-t border-emerald-200 bg-emerald-50">
        &copy; {new Date().getFullYear()} Carbon Agent | All rights reserved.
      </footer>
    </div>
  );
} 