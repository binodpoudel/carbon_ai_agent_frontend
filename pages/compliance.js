import React, { useEffect, useState } from "react";
import { CheckCircleIcon, ExclamationCircleIcon, DocumentTextIcon, SparklesIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import Image from "next/image";

// Backend API base (set in .env or fallback)
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function CompliancePage() {
  // --------- STATE HOOKS ----------
  const [verdict, setVerdict] = useState(null);                // Compliance verdict info
  const [obligations, setObligations] = useState([]);          // Obligations array
  const [recommendations, setRecommendations] = useState([]);  // Recommendations array
  const [simulateResult, setSimulateResult] = useState(null);  // Simulate modal info
  const [simulateLoading, setSimulateLoading] = useState(false);  // Loading state for simulate
  const [showConfetti, setShowConfetti] = useState(false);     // Confetti animation
  const [viewer, setViewer] = useState(null);                  // Citation/modal viewer
  const [search, setSearch] = useState("");                    // Obligations filter
  const [loading, setLoading] = useState(true);                // Initial loading
  const [error, setError] = useState("");                      // Error message

  // --------- FETCH DATA ON MOUNT ----------
  useEffect(() => {
    setLoading(true);
    // Fetch verdict, obligations, recommendations in parallel
    Promise.all([
      fetch(`${API_BASE}/compliance/verdict`).then(res => res.json()),
      fetch(`${API_BASE}/compliance/obligations`).then(res => res.json()),
      fetch(`${API_BASE}/compliance/recommendations`).then(res => res.json()),
    ])
      .then(([verdictData, obligationsData, recommendationsData]) => {
        setVerdict(verdictData);
        setObligations(obligationsData);
        setRecommendations(recommendationsData);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load compliance data from backend.");
        setLoading(false);
      });
  }, []);

  // --------- SIMULATE BUTTON HANDLER ----------
  const handleSimulate = async (rec) => {
    setSimulateLoading(true);
    try {
      // POST to /recommendations/simulate with { recommendationId }
      const res = await fetch(`${API_BASE}/recommendations/simulate`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ recommendationId: rec.id }),
      });
      if (!res.ok) throw new Error("Simulation failed.");
      const data = await res.json();
      setSimulateResult({
        title: rec.title,
        co2: data.co2,
        cost: data.cost
      });
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 1500);
    } catch (e) {
      setSimulateResult({ title: rec.title, co2: "N/A", cost: "N/A", error: "Simulation failed." });
    }
    setSimulateLoading(false);
  };

  // --------- CITATION VIEWER HANDLER ----------
  const handleOpenCitation = (citation) => setViewer(citation);

  // --------- FILTERED OBLIGATIONS ----------
  const filteredObligations = obligations.filter(
    (obl) =>
      obl.title?.toLowerCase().includes(search.toLowerCase()) ||
      obl.summary?.toLowerCase().includes(search.toLowerCase()) ||
      (obl.citations?.some((c) => c.label.toLowerCase().includes(search.toLowerCase())))
  );

  // --------- VERDICT CARD COLORS/ICON ---------
  const verdictColors =
    verdict?.status === "Compliant"
      ? "bg-emerald-100 border-emerald-400 text-emerald-900"
      : "bg-red-100 border-red-400 text-red-900";
  const verdictIcon =
    verdict?.status === "Compliant"
      ? <CheckCircleIcon className="h-12 w-12 text-emerald-500" />
      : <ExclamationCircleIcon className="h-12 w-12 text-red-500" />;

  // --------- LOADING/ERROR STATE ---------
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-green-50">
        <div className="text-emerald-700 text-xl font-bold animate-pulse">Loading compliance panel...</div>
      </div>
    );
  }
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-green-50">
        <div className="text-red-500 text-lg font-bold">{error}</div>
      </div>
    );
  }

  // --------- MAIN UI ---------
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-blue-50 pb-8">
      {/* ---------------- HEADER ---------------- */}
      <header className="bg-gradient-to-r from-emerald-700 to-blue-600 py-8 shadow">
        <div className="max-w-5xl mx-auto px-4 flex items-center gap-3">
          <SparklesIcon className="h-8 w-8 text-yellow-300 animate-pulse" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-lg">
            Compliance & Recommendations
          </h1>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto w-full px-2">
        {/* --------- VERDICT CARD --------- */}
        {verdict && (
          <section className={`mt-8 mb-8 border-l-8 rounded-xl shadow-xl flex items-center gap-6 p-6 relative overflow-hidden ${verdictColors}`}>
            <div className="flex-shrink-0">{verdictIcon}</div>
            <div>
              <div className="font-extrabold text-2xl">{verdict.status}</div>
              <div className="text-md">{verdict.message}</div>
            </div>
          </section>
        )}

        {/* --------- OBLIGATIONS TABLE --------- */}
        <section className="mb-10">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2 gap-2">
            <h2 className="font-semibold text-emerald-900 text-2xl">Obligations</h2>
            <input
              type="text"
              placeholder="Search obligations..."
              className="border px-3 py-1.5 rounded-md shadow w-full md:w-64 focus:outline-emerald-500"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <div className="overflow-x-auto rounded-lg shadow">
            <table className="w-full bg-white">
              <thead className="sticky top-0 z-10 bg-emerald-700 text-white">
                <tr>
                  <th className="py-2 px-3 text-left">Obligation</th>
                  <th className="py-2 px-3 text-left">Summary</th>
                  <th className="py-2 px-3 text-left">Citations</th>
                </tr>
              </thead>
              <tbody>
                {filteredObligations.length === 0 ? (
                  <tr>
                    <td colSpan={3} className="text-center py-4 text-gray-400">
                      No obligations found.
                    </td>
                  </tr>
                ) : (
                  filteredObligations.map((obl) => (
                    <tr key={obl.id} className="border-b hover:bg-emerald-50 transition">
                      <td className="py-2 px-3 font-bold">{obl.title}</td>
                      <td className="py-2 px-3">{obl.summary}</td>
                      <td className="py-2 px-3 flex flex-wrap gap-2">
                        {obl.citations && obl.citations.map((c) => (
                          <button
                            key={c.id}
                            className="bg-emerald-100 text-emerald-800 rounded px-2 py-1 text-xs font-bold hover:bg-emerald-200 transition"
                            onClick={() => handleOpenCitation(c)}
                          >
                            <DocumentTextIcon className="inline h-4 w-4 mr-1 -mt-1" />
                            {c.label}
                          </button>
                        ))}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* --------- RECOMMENDATIONS CARDS --------- */}
        <section>
          <h2 className="font-semibold text-emerald-900 text-2xl mb-3">Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendations.map((rec) => (
              <div key={rec.id} className="bg-white rounded-2xl border border-emerald-100 shadow-xl p-6 flex flex-col gap-3 hover:shadow-emerald-200 transition relative overflow-hidden">
                {/* Tags row */}
                <div className="flex items-center gap-2 mb-1">
                  <ArrowRightIcon className="h-6 w-6 text-blue-400" />
                  {rec.tags?.map(tag => (
                    <span key={tag} className="ml-1 bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-semibold">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="font-bold text-lg text-emerald-700">{rec.title}</div>
                <div className="text-gray-700">{rec.description}</div>
                {/* Citation */}
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <span className="italic">Cites:</span>
                  <button
                    className="bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 font-bold"
                    onClick={() => handleOpenCitation(rec.cite)}
                  >
                    <DocumentTextIcon className="inline h-4 w-4 mr-1 -mt-1" />
                    {rec.cite?.label}
                  </button>
                </div>
                {/* Simulate Button */}
                <button
                  className={`mt-2 self-start flex items-center gap-2 bg-gradient-to-r from-emerald-700 to-blue-600 text-white px-4 py-1.5 rounded shadow-lg hover:scale-105 transition font-bold ${simulateLoading ? "opacity-60 pointer-events-none" : ""}`}
                  onClick={() => handleSimulate(rec)}
                  disabled={simulateLoading}
                >
                  <SparklesIcon className="h-5 w-5" />
                  {simulateLoading ? "Simulating..." : "Simulate"}
                </button>
                {/* Confetti animation on simulate */}
                {showConfetti && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{zIndex: 1001}} viewBox="0 0 500 200">
                    <g>
                      <circle cx="60" cy="30" r="5" fill="#38bdf8" />
                      <circle cx="140" cy="70" r="5" fill="#f59e42" />
                      <circle cx="230" cy="120" r="5" fill="#a7f3d0" />
                      <circle cx="340" cy="80" r="7" fill="#f87171" />
                      <circle cx="440" cy="50" r="6" fill="#a78bfa" />
                      <circle cx="320" cy="30" r="4" fill="#fde68a" />
                      <circle cx="100" cy="160" r="6" fill="#34d399" />
                      <circle cx="400" cy="150" r="6" fill="#fb7185" />
                    </g>
                  </svg>
                )}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* --------- SIMULATE RESULT MODAL --------- */}
      {simulateResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={() => setSimulateResult(null)}>
          <div className="bg-white rounded-lg p-7 max-w-sm w-full relative shadow-2xl animate-fadeIn" onClick={e => e.stopPropagation()}>
            <button className="absolute top-2 right-3 text-lg font-bold text-gray-400 hover:text-red-500" onClick={() => setSimulateResult(null)}>×</button>
            <div className="text-emerald-900 font-bold text-xl mb-2 flex items-center gap-2">
              <SparklesIcon className="h-6 w-6 text-yellow-400" /> Projected Impact
            </div>
            <div className="font-semibold mb-2">{simulateResult?.title}</div>
            {simulateResult?.error ? (
              <div className="text-red-500 font-bold">{simulateResult.error}</div>
            ) : (
              <div className="flex flex-col gap-1 mb-2">
                <div>CO₂ Reduction: <span className="font-bold text-emerald-700">{simulateResult?.co2} kg</span></div>
                <div>Cost Reduction: <span className="font-bold text-blue-700">${simulateResult?.cost}</span></div>
              </div>
            )}
            <div className="text-xs text-gray-500 mt-2">* Projected impact based on current data.</div>
          </div>
        </div>
      )}

      {/* --------- DOCUMENT VIEWER MODAL --------- */}
      {viewer && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={() => setViewer(null)}>
          <div className="bg-white rounded-lg p-7 max-w-xl w-full relative shadow-2xl animate-fadeIn" onClick={e => e.stopPropagation()}>
            <button className="absolute top-2 right-3 text-lg font-bold text-gray-400 hover:text-red-500" onClick={() => setViewer(null)}>×</button>
            <div className="font-semibold text-emerald-900 mb-2 flex items-center gap-2">
              <DocumentTextIcon className="h-5 w-5 text-blue-400" />
              Citation: {viewer?.label}
            </div>
            {/* Show snippet, or embed for pdf/image */}
            <div className="text-gray-800 whitespace-pre-line mb-4">
              {viewer?.snippet}
            </div>
            {/* Advanced: If type is pdf/image, show embed or image */}
            {viewer?.type === "pdf" && viewer?.url && (
              <iframe src={viewer.url} className="w-full h-64 rounded border" title="PDF Preview"></iframe>
            )}
            {viewer?.type === "image" && viewer?.url && (
              <Image src={viewer.url} alt="Preview" width={400} height={240} className="rounded" />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

