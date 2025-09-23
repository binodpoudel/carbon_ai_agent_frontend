import React, { useEffect, useState } from "react";
export default function CompliancePage() {
  // Obligations/status from backend
  const [obligations, setObligations] = useState([]);
  useEffect(() => {
    // FRONTEND should fetch from backend API here
    // Backend should expose e.g. /api/compliance/obligations
    fetch("/api/compliance/obligations")
      .then(r => r.json())
      .then(setObligations);
  }, []);

  return (
    <div className="w-full min-h-screen bg-[#F6FFF6]">
      <main className="flex-1 flex flex-col items-center py-10 px-2 md:px-6">
        <div className="w-full max-w-3xl bg-white shadow rounded-lg p-6 border border-green-200">
          <h2 className="text-2xl font-bold text-[#1B5E20] mb-4">
            Compliance Status & Obligations
          </h2>
          <table className="min-w-full text-left mt-4">
            <thead>
              <tr className="bg-green-100">
                <th className="py-2 px-3 font-semibold">Regulation</th>
                <th className="py-2 px-3 font-semibold">Status</th>
                <th className="py-2 px-3 font-semibold">Deadline</th>
              </tr>
            </thead>
            <tbody>
              {obligations.length === 0 && (
                <tr>
                  <td colSpan={3} className="py-4 text-center text-gray-400">
                    Loading...
                  </td>
                </tr>
              )}
              {obligations.map((o, i) => (
                <tr key={o.regulation} className="border-b">
                  <td className="py-2 px-3">{o.regulation}</td>
                  <td className={`py-2 px-3 font-bold ${o.status === "Compliant" ? "text-green-700" : "text-yellow-700"}`}>{o.status}</td>
                  <td className="py-2 px-3">{o.deadline}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}