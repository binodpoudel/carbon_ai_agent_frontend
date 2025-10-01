/**
 * Documents Page
 * 
 * This frontend strictly follows the backend schema:
 * - document_id: Unique ID for the document (string)
 * - filename: Name of the uploaded file (string)
 * - status: "in-progress" | "uploaded" | "failed"
 * - uploaded_at: ISO datetime string (optional column in table)
 * 
 * NO preview, delete, or extra actions (per backend instructions).
 * 
 * See backend models: DocumentItemResponse, DocumentListResponse
 */

import React, { useEffect, useState, useRef } from "react";

// Backend API base URL (from .env or fallback to localhost)
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function DocumentsPage() {
  // State and refs
  const fileInput = useRef();
  const [uploading, setUploading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [region, setRegion] = useState("");
  const [industry, setIndustry] = useState("");
  const [tags, setTags] = useState([]);
  const [tagInput, setTagInput] = useState("");
  const allowedExtensions = ["pdf", "png", "jpg", "jpeg"];

  // Fetch all documents from backend on mount
  useEffect(() => {
    async function loadDocs() {
      try {
        const res = await fetch(`${API_BASE}/documents/list_documents`, {
          credentials: "include",
        });
        if (!res.ok) return;
        const data = await res.json();
        setDocuments(data.documents);
      } catch (err) {
        console.error(err);
      }
    }
    loadDocs();
  }, []);

  // Handle file upload
  const handleUpload = async (files) => {
    const filesArr = Array.from(files);

    // Validate extension
    for (const file of filesArr) {
      const ext = file.name.split(".").pop().toLowerCase();
      if (!allowedExtensions.includes(ext)) {
        alert(
          `File "${file.name}" is not an allowed format. Only PDF, PNG, JPG/JPEG files are accepted.`
        );
        return;
      }
    }

    setUploading(true);
    for (const file of filesArr) {
      const formData = new FormData();
      formData.append("file", file);
      if (region) formData.append("region", region);
      if (industry) formData.append("industry", industry);
      tags.forEach((tag) => formData.append("tags", tag));
      try {
        const res = await fetch(`${API_BASE}/documents/upload`, {
          method: "POST",
          body: formData,
          credentials: "include",
        });
        if (res.ok) {
          // After upload, re-fetch all documents for live update
          const docsRes = await fetch(`${API_BASE}/documents/list_documents`, {
            credentials: "include",
          });
          if (docsRes.ok) {
            const docsData = await docsRes.json();
            setDocuments(docsData.documents);
          }
        }
      } catch (err) {
        alert(`Upload failed: ${err.message}`);
      }
    }
    setUploading(false);
  };

  // Handle drag & drop uploads
  const handleDrop = (e) => {
    e.preventDefault();
    handleUpload(e.dataTransfer.files);
  };

  // Prevent browser navigation on drag/drop
  useEffect(() => {
    const prevent = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    window.addEventListener("dragover", prevent);
    window.addEventListener("drop", prevent);
    return () => {
      window.removeEventListener("dragover", prevent);
      window.removeEventListener("drop", prevent);
    };
  }, []);

  // UI
  return (
    <div className="min-h-screen bg-[#F6FFF6] flex items-center justify-center px-2">
      <div className="w-full max-w-3xl bg-white shadow-lg rounded-xl p-6 my-10">
        <h2 className="text-3xl font-bold mb-4 text-green-800 text-center">
          Upload Documents
        </h2>

        {/* ---- Upload Form ---- */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label className="block font-medium text-green-900 mb-1">
              Region (optional)
            </label>
            <input
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              placeholder="Region"
              disabled={uploading}
            />
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">
              Industry (optional)
            </label>
            <input
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={industry}
              onChange={(e) => setIndustry(e.target.value)}
              placeholder="Industry"
              disabled={uploading}
            />
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">
              Tags (optional)
            </label>
            <div className="flex flex-wrap gap-1">
              {tags.map((tag, idx) => (
                <span
                  key={idx}
                  className="bg-green-200 text-green-800 px-2 py-0.5 rounded flex items-center"
                >
                  {tag}
                  <button
                    className="ml-1 text-red-500 hover:text-red-700"
                    onClick={() =>
                      setTags(tags.filter((_, i) => i !== idx))
                    }
                    type="button"
                    tabIndex={-1}
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                className="border border-green-300 rounded px-2 py-1 w-24"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && tagInput.trim()) {
                    setTags([...tags, tagInput.trim()]);
                    setTagInput("");
                    e.preventDefault();
                  }
                }}
                placeholder="Add tag"
                disabled={uploading}
              />
            </div>
          </div>
        </div>

        {/* ---- Drag & Drop Upload Area ---- */}
        <div
          className={`border-2 border-dashed border-green-300 rounded-lg p-8 mb-6 text-center cursor-pointer transition-all duration-200
            ${uploading ? "opacity-60" : "hover:bg-green-50"}
          `}
          onClick={() => !uploading && fileInput.current.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={handleDrop}
          style={{ minHeight: "90px" }}
        >
          <input
            type="file"
            ref={fileInput}
            className="hidden"
            onChange={(e) => handleUpload(e.target.files)}
            disabled={uploading}
            multiple
          />
          <span className="text-green-700 font-medium text-lg">
            {uploading ? "Uploading..." : "Drag & drop, or click to select files"}
          </span>
        </div>

        {/* ---- Uploaded Documents Table ---- */}
        <h3 className="text-xl font-semibold mb-3 text-green-900 text-center">
          Your Uploaded Documents
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full bg-green-50 rounded shadow-sm">
            <thead>
              <tr className="bg-green-100 text-green-900">
                <th className="py-2 px-3 text-left">File Name</th>
                <th className="py-2 px-3 text-left">Document ID</th>
                <th className="py-2 px-3 text-left">Status</th>
                <th className="py-2 px-3 text-left">Uploaded At</th>
              </tr>
            </thead>
            <tbody>
              {documents.length === 0 ? (
                <tr>
                  <td colSpan={4} className="text-center py-4 text-gray-400">
                    No uploads yet.
                  </td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc.document_id} className="hover:bg-green-50">
                    <td className="py-2 px-3">{doc.filename}</td>
                    <td className="py-2 px-3">{doc.document_id}</td>
                    <td className="py-2 px-3">
                      <span
                        className={
                          "inline-block px-3 py-1 rounded-full text-xs font-bold " +
                          (doc.status === "uploaded"
                            ? "bg-green-200 text-green-900"
                            : doc.status === "in-progress"
                            ? "bg-yellow-100 text-yellow-700"
                            : doc.status === "failed"
                            ? "bg-red-100 text-red-700"
                            : "bg-gray-100 text-gray-700")
                        }
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-2 px-3">
                      {doc.uploaded_at
                        ? new Date(doc.uploaded_at).toLocaleString()
                        : "--"}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/*
==================================================================================
Summary of logic & UI:
- Fetches all documents on mount and renders in table.
- Handles upload; after upload, re-fetches all docs (always up to date).
- Only uses backend API schema: document_id, filename, status, uploaded_at.
- NO preview, delete, or extra actions, per backend request.
- Responsive, clean Tailwind UI for easy use on all device sizes.
- Plenty of comments for future contributors.
==================================================================================
*/