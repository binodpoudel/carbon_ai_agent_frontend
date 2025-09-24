import React from "react";
import { ArrowRightIcon, SparklesIcon, DocumentTextIcon } from "@heroicons/react/24/outline";

/**
 * RecommendationCard
 * Displays a single recommendation card, with simulate button and citation.
 * Props:
 *  - rec: recommendation object
 *  - onSimulate: function to call when simulate is clicked
 *  - simulateLoading: boolean, disables button
 *  - onCitationClick: function to open citation modal
 *  - showConfetti: boolean, if true shows confetti animation
 */
export default function RecommendationCard({ rec, onSimulate, simulateLoading, onCitationClick, showConfetti }) {
  return (
    <div className="bg-white rounded-2xl border border-emerald-100 shadow-xl p-6 flex flex-col gap-3 hover:shadow-emerald-200 transition relative overflow-hidden">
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
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <span className="italic">Cites:</span>
        <button
          className="bg-blue-100 text-blue-700 px-2 py-1 rounded hover:bg-blue-200 font-bold"
          onClick={() => onCitationClick(rec.cite)}
        >
          <DocumentTextIcon className="inline h-4 w-4 mr-1 -mt-1" />
          {rec.cite?.label}
        </button>
      </div>
      <button
        className={`mt-2 self-start flex items-center gap-2 bg-gradient-to-r from-emerald-700 to-blue-600 text-white px-4 py-1.5 rounded shadow-lg hover:scale-105 transition font-bold ${simulateLoading ? "opacity-60 pointer-events-none" : ""}`}
        onClick={() => onSimulate(rec)}
        disabled={simulateLoading}
      >
        <SparklesIcon className="h-5 w-5" />
        {simulateLoading ? "Simulating..." : "Simulate"}
      </button>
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
  );
}