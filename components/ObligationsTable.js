import React from "react";
import { DocumentTextIcon } from "@heroicons/react/24/outline";

/**
 * ObligationsTable
 * Shows the obligations as a searchable table.
 * Props:
 *  - obligations: Array of obligations to display
 *  - search: string (current search term)
 *  - setSearch: function to update search term
 *  - onCitationClick: function to open citation modal
 */
export default function ObligationsTable({ obligations, search, setSearch, onCitationClick }) {
  return (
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
            {obligations.length === 0 ? (
              <tr>
                <td colSpan={3} className="text-center py-4 text-gray-400">
                  No obligations found.
                </td>
              </tr>
            ) : (
              obligations.map((obl) => (
                <tr key={obl.id} className="border-b hover:bg-emerald-50 transition">
                  <td className="py-2 px-3 font-bold">{obl.title}</td>
                  <td className="py-2 px-3">{obl.summary}</td>
                  <td className="py-2 px-3 flex flex-wrap gap-2">
                    {obl.citations && obl.citations.map((c) => (
                      <button
                        key={c.id}
                        className="bg-emerald-100 text-emerald-800 rounded px-2 py-1 text-xs font-bold hover:bg-emerald-200 transition"
                        onClick={() => onCitationClick(c)}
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
  );
}