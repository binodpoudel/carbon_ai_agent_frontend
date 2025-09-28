import React, { useEffect, useState } from "react";

// Use backend API base from env or default to localhost:8000
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function EmissionsPage() {
  // Emissions data from backend
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // FIX: Fetch from backend API, not frontend API routes
    fetch(`${API_BASE}/emissions/summary`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch summary");
        return r.json();
      })
      .then(setSummary)
      .catch((err) => {
        console.error("Error fetching emissions summary:", err);
        setSummary(null);
      });

    fetch(`${API_BASE}/emissions/chart`)
      .then((r) => {
        if (!r.ok) throw new Error("Failed to fetch chart");
        return r.json();
      })
      .then(setChartData)
      .catch((err) => {
        console.error("Error fetching emissions chart:", err);
        setChartData(null);
      });
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#F6FFF6]">
      <main className="flex-1 flex flex-col items-center py-10 px-2 md:px-6">
        <div className="w-full max-w-3xl bg-white shadow rounded-lg p-6 border border-green-200">
          <h2 className="text-2xl font-bold text-[#1B5E20] mb-4">
            CO₂ Emissions Summary
          </h2>
          {/* Cards: Use backend summary data */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <div className="bg-green-100 text-green-800 p-4 rounded shadow text-center">
              <div className="text-3xl font-bold">
                {summary ? summary.totalCO2 : "--"}
              </div>
              <div className="text-sm">Total CO₂ (kg)</div>
            </div>
            <div className="bg-green-100 text-green-800 p-4 rounded shadow text-center">
              <div className="text-3xl font-bold">
                {summary ? summary.scope2 : "--"}
              </div>
              <div className="text-sm">Scope 2 (kg)</div>
            </div>
            <div className="bg-green-100 text-green-800 p-4 rounded shadow text-center">
              <div className="text-3xl font-bold">
                {summary ? summary.scope3 : "--"}
              </div>
              <div className="text-sm">Scope 3 (kg)</div>
            </div>
          </div>
          {/* Chart: Use backend chart data */}
          <div className="bg-green-50 rounded p-6 shadow-inner min-h-[200px] flex items-center justify-center text-green-800">
            {/* Replace below with your chart component, pass chartData */}
            {chartData ? "[CO₂ Emissions Chart]" : "Loading chart..."}
          </div>
        </div>
      </main>
    </div>
  );
}

/*
Summary of fixes:
- Fetches data from backend API, not frontend API routes
- Uses API_BASE env for robust configuration
- Adds error handling to avoid crashes and show meaningful errors in console
*/