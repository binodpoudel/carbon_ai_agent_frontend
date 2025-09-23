import React, { useEffect, useState } from "react";

export default function EmissionsPage() {
  // Emissions data from backend
  const [summary, setSummary] = useState(null);
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    // FRONTEND should fetch from backend API here
    // Backend should expose e.g. /api/emissions/summary and /api/emissions/chart
    // Example:
    fetch("/api/emissions/summary").then(r=>r.json()).then(setSummary);
    fetch("/api/emissions/chart").then(r=>r.json()).then(setChartData);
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