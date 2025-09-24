import React from "react";
import { SparklesIcon } from "@heroicons/react/24/outline";

/**
 * SimulateModal
 * Modal for showing simulation results (CO2/cost).
 * Props:
 *  - result: { title, co2, cost, error? }
 *  - onClose: function to close the modal
 */
export default function SimulateModal({ result, onClose }) {
  if (!result) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-lg p-7 max-w-sm w-full relative shadow-2xl animate-fadeIn" onClick={e => e.stopPropagation()}>
        <button className="absolute top-2 right-3 text-lg font-bold text-gray-400 hover:text-red-500" onClick={onClose}>×</button>
        <div className="text-emerald-900 font-bold text-xl mb-2 flex items-center gap-2">
          <SparklesIcon className="h-6 w-6 text-yellow-400" /> Projected Impact
        </div>
        <div className="font-semibold mb-2">{result?.title}</div>
        {result?.error ? (
          <div className="text-red-500 font-bold">{result.error}</div>
        ) : (
          <div className="flex flex-col gap-1 mb-2">
            <div>CO₂ Reduction: <span className="font-bold text-emerald-700">{result?.co2} kg</span></div>
            <div>Cost Reduction: <span className="font-bold text-blue-700">${result?.cost}</span></div>
          </div>
        )}
        <div className="text-xs text-gray-500 mt-2">* Projected impact based on current data.</div>
      </div>
    </div>
  );
}