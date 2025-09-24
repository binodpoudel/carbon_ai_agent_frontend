import React, { useEffect, useState } from "react";
import ComplianceVerdictCard from "../components/ComplianceVerdictCard";
import ObligationsTable from "../components/ObligationsTable";
import RecommendationCard from "../components/RecommendationCard";
import SimulateModal from "../components/SimulateModal";
import CitationViewerModal from "../components/CitationViewerModal";
import { SparklesIcon } from "@heroicons/react/24/outline";

// Set backend API base from .env or fallback to localhost
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function CompliancePage() {
  // ---- State hooks for each piece of data/UI ----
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

  // ---- Fetch all compliance data from backend API on mount ----
  useEffect(() => {
    setLoading(true);
    // Fetch verdict, obligations, recommendations in parallel from backend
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

  // ---- Simulate Button Handler ----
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

  // ---- Handler for opening the citation/document viewer modal ----
  const handleOpenCitation = (citation) => setViewer(citation);

  // ---- Obligations Table: Filtered by search box ----
  const filteredObligations = obligations.filter(
    (obl) =>
      obl.title?.toLowerCase().includes(search.toLowerCase()) ||
      obl.summary?.toLowerCase().includes(search.toLowerCase()) ||
      (obl.citations?.some((c) => c.label.toLowerCase().includes(search.toLowerCase())))
  );

  // ---- Loading and error states ----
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

  // ---- Main UI ----
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-emerald-50 to-blue-50 pb-8">
      {/* Header bar */}
      <header className="bg-gradient-to-r from-emerald-700 to-blue-600 py-8 shadow">
        <div className="max-w-5xl mx-auto px-4 flex items-center gap-3">
          <SparklesIcon className="h-8 w-8 text-yellow-300 animate-pulse" />
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight drop-shadow-lg">
            Compliance & Recommendations
          </h1>
        </div>
      </header>
      <main className="flex-1 max-w-5xl mx-auto w-full px-2">
        {/* Verdict Card */}
        <ComplianceVerdictCard verdict={verdict} />
        {/* Obligations Table (with search/filter) */}
        <ObligationsTable
          obligations={filteredObligations}
          search={search}
          setSearch={setSearch}
          onCitationClick={handleOpenCitation}
        />
        {/* Recommendations Cards */}
        <section>
          <h2 className="font-semibold text-emerald-900 text-2xl mb-3">Recommendations</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendations.map((rec) => (
              <RecommendationCard
                key={rec.id}
                rec={rec}
                onSimulate={handleSimulate}
                simulateLoading={simulateLoading}
                onCitationClick={handleOpenCitation}
                showConfetti={showConfetti}
              />
            ))}
          </div>
        </section>
      </main>
      {/* Simulate Modal (shows projected CO2/cost) */}
      <SimulateModal result={simulateResult} onClose={() => setSimulateResult(null)} />
      {/* Citation Viewer Modal (shows snippet or doc) */}
      <CitationViewerModal citation={viewer} onClose={() => setViewer(null)} />
    </div>
  );
}

/*
  ----------------- API CONTRACT (for Backend/Frontend) -----------------
  GET /compliance/verdict
    → { status: "Compliant", message: "...", icon: "compliant" }
  GET /compliance/obligations
    → [ { id, title, summary, citations: [ { id, label, snippet, type, url? } ] } ]
  GET /compliance/recommendations
    → [ { id, title, description, tags, projected: { co2, cost }, cite: { id, label, snippet, type, url? } } ]
  POST /recommendations/simulate (body: { recommendationId })
    → { co2, cost }
  --------------------------------------------------------------
  - All API calls are clearly marked in the code.
  - The UI is fully responsive, uses Tailwind CSS, Heroicons, and is heavily commented for backend/frontend clarity.
*/