import React, { useEffect, useState, useRef } from "react";

//Backend API base URL here or via NEXT_PUBLIC_API_BASE in .env
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

export default function DocumentsPage() {
  // -------------------- STATE HOOKS --------------------
  const fileInput = useRef();
  const [uploading, setUploading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Optional metadata fields for upload (region, industry, tags)
  const [region, setRegion] = useState("");
  const [industry, setIndustry] = useState("");
  const [tags, setTags] = useState([]);
<<<<<<< Updated upstream
  const [tagInput, setTagInput] = useState("");
  const allowedExtensions = ["pdf", "png", "jpg", "jpeg"];

  // -------------------- FETCH PERSISTED DOCUMENTS ON INITIAL MOUNT --------------------
  useEffect(() => {
    const loadDocs = async () => {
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
    };
    loadDocs();
  }, []);


=======
  const [tagInput, setTagInput] = useState(""); // for tag entry
>>>>>>> Stashed changes

  // -------------------- HANDLE FILE UPLOAD --------------------
  // Only sends file (required), region (optional), industry (optional), tags[] (optional) in FormData
  const handleUpload = async files => {
<<<<<<< Updated upstream
    const filesArr = Array.from(files);
    for (const file of filesArr) {
      const ext = file.name.split(".").pop().toLowerCase();
      if (!allowedExtensions.includes(ext)) {
        alert(
          `File "${file.name}" is not an allowed format. Only PDF, PNG, JPG/JPEG files are accepted.`
        );
        return;
      }
    }

=======
>>>>>>> Stashed changes
    setUploading(true);
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);

      // Add new optional fields if filled
      if (region) formData.append("region", region);
      if (industry) formData.append("industry", industry);
      tags.forEach(tag => formData.append("tags", tag));

<<<<<<< Updated upstream
      try {
        const res = await fetch(`${API_BASE}/documents/upload`, {
          method: "POST",
          body: formData,
          credentials: "include",
        });

        if (res.ok) {
          const doc = await res.json();
          setDocuments(docs => [
            ...docs,
            { ...doc, error: null, pollAttempts: 0 },
          ]);
        } else {
          setDocuments(docs => [
            ...docs,
            {
              filename: file.name,
              document_id: "-",
              status: "failed",
              error: "Upload failed",
              pollAttempts: 0,
            },
          ]);
        }
      } catch (err) {
        setDocuments(docs => [
          ...docs,
          {
            filename: file.name,
            document_id: "-",
=======
      // Send POST /documents/upload (backend handles session/cookie)
      const res = await fetch(`${API_BASE}/documents/upload`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (res.ok) {
        const data = await res.json();
        // Add file to docs list, start polling for status
        setDocuments(docs => [
          ...docs,
          {
            name: file.name,
            id: data.session_id,
            status: data.status || "processing",
            error: null,
            pollAttempts: 0,
          },
        ]);
      } else {
        setDocuments(docs => [
          ...docs,
          {
            name: file.name,
            id: "-",
>>>>>>> Stashed changes
            status: "failed",
            error: err.message,
            pollAttempts: 0,
          },
        ]);
      }
    }
    setUploading(false);
  };

<<<<<<< Updated upstream
=======
  // -------------------- POLL FOR DOCUMENT STATUS --------------------
  useEffect(() => {
    documents.forEach(doc => {
      if (
        doc.id &&
        !["completed", "failed"].includes(doc.status) &&
        !polling[doc.id]
      ) {
        let attempts = 0;
        const intervalId = setInterval(async () => {
          try {
            const res = await fetch(`${API_BASE}/documents/${doc.id}`, {
              method: "GET",
              credentials: "include",
            });
            attempts++;
            if (!res.ok) throw new Error("Status check failed");
            const data = await res.json();
            setDocuments(docs =>
              docs.map(d =>
                d.id === doc.id
                  ? {
                      ...d,
                      status: data.status,
                      error: null,
                      pollAttempts: attempts,
                    }
                  : d
              )
            );
            if (["completed", "failed"].includes(data.status)) {
              clearInterval(intervalId);
              setPolling(p => {
                const copy = { ...p };
                delete copy[doc.id];
                return copy;
              });
            }
          } catch (err) {
            attempts++;
            if (attempts >= 5) {
              setDocuments(docs =>
                docs.map(d =>
                  d.id === doc.id
                    ? {
                        ...d,
                        status: "failed",
                        error: "Could not check status. Please try again later.",
                        pollAttempts: attempts,
                      }
                    : d
                )
              );
              clearInterval(intervalId);
              setPolling(p => {
                const copy = { ...p };
                delete copy[doc.id];
                return copy;
              });
            }
          }
        }, 2000);
        setPolling(p => ({ ...p, [doc.id]: intervalId }));
      }
    });
    return () => {
      Object.values(polling).forEach(clearInterval);
    };
    // eslint-disable-next-line
  }, [documents]);

>>>>>>> Stashed changes
  // -------------------- PREVENT BROWSER FILE DROP --------------------
  useEffect(() => {
    const prevent = e => {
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

  // -------------------- HANDLE DRAG DROP & FILE SELECTION --------------------
  const handleDrop = e => {
    e.preventDefault();
    handleUpload(e.dataTransfer.files);
  };

  // -------------------- HANDLE DOCUMENT PREVIEW --------------------
<<<<<<< Updated upstream
  const handlePreview = async (document_id, filename) => {
    setPreviewError("");
    const url = `${API_BASE}/documents/download/${document_id}`;
    try {
      const res = await fetch(url, { credentials: "include" });
      if (!res.ok) throw new Error("Preview unavailable");
      const contentType = res.headers.get("content-type");
      if (
        !contentType ||
        (!contentType.startsWith("image/") && contentType !== "application/pdf")
      ) {
        throw new Error("Unsupported file type for preview.");
      }
      setPreviewUrl({ url, name: filename, type: contentType });
    } catch (error) {
      setPreviewError(error.message);
      setPreviewUrl(null);
=======
  const handlePreview = (id, name) => {
    const url = `${API_BASE}/documents/download/${id}`;
    setPreviewUrl({ url, name });
  };
  const closePreview = () => setPreviewUrl(null);

  // -------------------- HANDLE DOCUMENT DELETE --------------------
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this document?')) return;
    const res = await fetch(`${API_BASE}/documents/${id}`, {
      method: "DELETE",
      credentials: "include"
    });
    if (res.ok) {
      setDocuments(docs => docs.filter(doc => doc.id !== id));
    } else {
      alert('Failed to delete document.');
>>>>>>> Stashed changes
    }
  };

  // -------------------- UTILITY: FILE TYPE CHECK FOR PREVIEW MODAL --------------------
  const getFileType = (filename) => {
    if (!filename) return '';
    const ext = filename.split('.').pop().toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(ext)) return 'image';
    if (["pdf"].includes(ext)) return 'pdf';
    return 'other';
  };

  // -------------------- RENDER --------------------
  return (
    <div className="w-full min-h-screen bg-[#F6FFF6]">
      <div className="max-w-2xl mx-auto bg-white shadow p-6 rounded my-10">
        <h2 className="text-2xl font-bold mb-4 text-green-800">
          Upload Document
        </h2>

        {/* Optional Metadata Fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block font-medium text-green-900 mb-1">
              Region (optional)
            </label>
            <input
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={region}
              onChange={e => setRegion(e.target.value)}
              placeholder="Region"
            />
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">
              Industry (optional)
            </label>
            <input
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={industry}
              onChange={e => setIndustry(e.target.value)}
              placeholder="Industry"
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
                  className="bg-green-200 text-green-800 px-2 py-0.5 rounded"
                >
                  {tag}
                  <button
                    className="ml-1 text-red-600"
                    onClick={() =>
                      setTags(tags.filter((_, i) => i !== idx))
                    }
                    type="button"
                  >
                    ×
                  </button>
                </span>
              ))}
              <input
                className="border border-green-300 rounded px-2 py-1 w-24"
                value={tagInput}
                onChange={e => setTagInput(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && tagInput.trim()) {
                    setTags([...tags, tagInput.trim()]);
                    setTagInput("");
                    e.preventDefault();
                  }
                }}
                placeholder="Add tag"
              />
            </div>
          </div>
        </div>

        {/* Drag & drop area and file input */}
        <div
          className={`border-2 border-dashed border-green-300 rounded-lg p-8 mb-4 text-center cursor-pointer transition ${
            uploading ? "opacity-60" : "hover:bg-green-50"
          }`}
          onClick={() => !uploading && fileInput.current.click()}
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
        >
          <input
            type="file"
            ref={fileInput}
            className="hidden"
            onChange={e => handleUpload(e.target.files)}
            disabled={uploading}
          />
          <span className="text-green-700 font-medium">
            {uploading ? "Uploading..." : "Drag & drop file, or click to select"}
          </span>
        </div>

        {/* Uploaded documents table */}
        <h3 className="text-lg font-semibold mb-2 text-green-900">
          Your Uploaded Documents
        </h3>
<<<<<<< Updated upstream
=======
        {/* Document table */}
>>>>>>> Stashed changes
        <div className="overflow-x-auto">
          <table className="w-full bg-green-50 rounded">
            <thead>
              <tr>
                <th className="py-1 px-2 text-left">File Name</th>
                <th className="py-1 px-2 text-left">Session ID</th>
                <th className="py-1 px-2 text-left">Status</th>
                <th className="py-1 px-2 text-left">Error</th>
                <th className="py-1 px-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {documents.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-3 text-gray-400">
                    No uploads yet.
                  </td>
                </tr>
              ) : (
                documents.map(doc => (
                  <tr key={doc.document_id}>
                    <td className="py-1 px-2">{doc.filename}</td>
                    <td className="py-1 px-2">{doc.document_id}</td>
                    <td className="py-1 px-2 capitalize">
                      <span
                        className={`px-2 py-1 rounded text-xs font-bold
<<<<<<< Updated upstream
                          ${
                            doc.status === "uploaded"
                              ? "bg-green-100 text-green-700"
                              : doc.status === "in-progress"
                              ? "bg-yellow-100 text-yellow-700"
                              : doc.status === "failed"
                              ? "bg-red-100 text-red-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
=======
                        ${doc.status === "completed"
                          ? "bg-green-100 text-green-700"
                          : doc.status === "processing"
                          ? "bg-yellow-100 text-yellow-700"
                          : doc.status === "failed"
                          ? "bg-red-100 text-red-700"
                          : "bg-gray-100 text-gray-700"
                        }`}
>>>>>>> Stashed changes
                      >
                        {doc.status}
                      </span>
                    </td>
                    <td className="py-1 px-2">
                      {doc.error && (
                        <div className="text-red-500">{doc.error}</div>
                      )}
                    </td>
                    {/* Actions column: Preview, View (detail page), Delete */}
                    <td className="py-1 px-2 flex gap-2">
                      {/* Preview button only enabled if upload is completed */}
                      <button
                        className="text-blue-600 underline mr-2 disabled:opacity-50"
                        onClick={() => handlePreview(doc.id, doc.name)}
                        disabled={doc.status !== "completed"}
                      >
                        Preview
                      </button>
                      {/* View button: Link to detail page */}
                      <a
                        href={`/documents/${doc.id}`}
                        className="text-green-600 underline mr-2"
                        target="_self"
                        rel="noopener noreferrer"
                      >
                        View
                      </a>
                      {/* Delete button */}
                      <button
                        className="text-red-600 underline"
                        onClick={() => handleDelete(doc.id)}
                        disabled={doc.status !== "completed"}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
<<<<<<< Updated upstream

      {/* Preview Modal */}
      {(previewUrl || previewError) && (
=======
      {/* Preview Modal */}
      {previewUrl && (
>>>>>>> Stashed changes
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={closePreview}
        >
<<<<<<< Updated upstream
          <div
            className="bg-white rounded-lg p-4 max-w-2xl max-h-[80vh] overflow-auto relative"
            onClick={e => e.stopPropagation()}
          >
            <button
              className="absolute top-2 right-2 text-xl hover:text-red-500"
              onClick={closePreview}
            >
              ×
            </button>
            {previewError ? (
              <div className="text-red-500 font-bold mb-2">{previewError}</div>
            ) : (
              previewUrl && (
                <>
                  <div className="mb-2 text-green-800 font-bold">
                    {previewUrl.name}
                  </div>
                  {previewUrl.type.startsWith("image/") ? (
                    <img
                      src={previewUrl.url}
                      alt="Preview"
                      className="max-w-full max-h-[70vh]"
                      style={{ height: "auto", width: "100%" }}
                    />
                  ) : previewUrl.type === "application/pdf" ? (
                    <embed
                      src={previewUrl.url}
                      type="application/pdf"
                      width="600"
                      height="500"
                    />
                  ) : (
                    <a
                      href={previewUrl.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-600 underline"
                    >
                      Open file in new tab
                    </a>
                  )}
                </>
              )
=======
          <div className="bg-white rounded-lg p-4 max-w-2xl max-h-[80vh] overflow-auto relative" onClick={e => e.stopPropagation()}>
            <button className="absolute top-2 right-2 text-xl hover:text-red-500" onClick={closePreview}>×</button>
            <div className="mb-2 text-green-800 font-bold">{previewUrl.name}</div>
            {/* File type check for image/PDF */}
            {getFileType(previewUrl.name) === 'image' ? (
              <Image src={previewUrl.url} alt="Preview"
                width={600}
                height={400}
                className="max-w-full max-h-[70vh]"
                style={{ height: 'auto', width: '100%' }}
              />
            ) : getFileType(previewUrl.name) === 'pdf' ? (
              <embed src={previewUrl.url} type="application/pdf" width="600" height="500" />
            ) : (
              <a href={previewUrl.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                Open file in new tab
              </a>
>>>>>>> Stashed changes
            )}
          </div>
        </div>
      )}
    </div>
  );
<<<<<<< Updated upstream
}
=======
}
>>>>>>> Stashed changes
