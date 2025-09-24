import React from "react";
import { DocumentTextIcon } from "@heroicons/react/24/outline";
import Image from "next/image";

/**
 * CitationViewerModal
 * Modal for viewing citation snippet, PDF, or image.
 * Props:
 *  - citation: { label, snippet, type, url? }
 *  - onClose: function to close the modal
 */
export default function CitationViewerModal({ citation, onClose }) {
  if (!citation) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60" onClick={onClose}>
      <div className="bg-white rounded-lg p-7 max-w-xl w-full relative shadow-2xl animate-fadeIn" onClick={e => e.stopPropagation()}>
        <button className="absolute top-2 right-3 text-lg font-bold text-gray-400 hover:text-red-500" onClick={onClose}>×</button>
        <div className="font-semibold text-emerald-900 mb-2 flex items-center gap-2">
          <DocumentTextIcon className="h-5 w-5 text-blue-400" />
          Citation: {citation?.label}
        </div>
        <div className="text-gray-800 whitespace-pre-line mb-4">
          {citation?.snippet}
        </div>
        {citation?.type === "pdf" && citation?.url && (
          <iframe src={citation.url} className="w-full h-64 rounded border" title="PDF Preview"></iframe>
        )}
        {citation?.type === "image" && citation?.url && (
          <Image src={citation.url} alt="Preview" width={400} height={240} className="rounded" />
        )}
      </div>
    </div>
  );
}