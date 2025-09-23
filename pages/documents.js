import React, { useEffect, useState, useRef } from "react";
import Image from 'next/image';
// Set your backend API base URL here or via NEXT_PUBLIC_API_BASE in .env
const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

/**
 * Helper: Get a named cookie's value from document.cookie
 */
function getCookie(name) {
  if (typeof document === "undefined") return "";
  const v = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return v ? v.pop() : "";
}

export default function DocumentsPage() {
  // UI state
  const fileInput = useRef();
  const [companyId, setCompanyId] = useState("");
  const [uploading, setUploading] = useState(false);
  const [region, setRegion] = useState("us");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [documents, setDocuments] = useState([]); // Each: { name, id, status, error }
  const [polling, setPolling] = useState({});
  const [previewUrl, setPreviewUrl] = useState(null); // For modal preview

  // 1️⃣ On mount: Ensure company session/cookie exists!
  useEffect(() => {
    let cid = getCookie("company_id");
    if (!cid) {
      // Ask backend to create a company session and set cookie
      fetch(`${API_BASE}/company/create`, {
        method: "POST",
        credentials: "include",
      })
        .then(res => res.json())
        .then(data => {
          setCompanyId(data.company_id);
        });
    } else {
      setCompanyId(cid);
    }
  }, []);  

  // 2️⃣ Handle file upload (from input or drag-drop)
  const handleUpload = async files => {
    setUploading(true);
    for (const file of files) {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("region", region);
      formData.append("company", company);
      formData.append("country", country);

      // Send POST /documents/upload (cookie required)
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
            status: "failed",
            error: "Upload failed",
            pollAttempts: 0,
          },
        ]);
      }
    }
    setUploading(false);
  };

  // 3️⃣ Poll for document status, with error handling
  useEffect(() => {
    documents.forEach(doc => {
      // Only poll if not complete/failed and not already polling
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
            // After 5 failures, mark as failed
            if (attempts >= 5) {
              setDocuments(docs =>
                docs.map(d =>
                  d.id === doc.id
                    ? {
                        ...d,
                        status: "failed",
                        error:
                          "Could not check status. Please try again later.",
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
    // Cleanup: stop all polling intervals on unmount
    return () => {
      Object.values(polling).forEach(clearInterval);
    };
    // eslint-disable-next-line
  }, [documents]);

  // 4️⃣ Prevent drag-and-drop from opening files in browser
  useEffect(() => {
    const prevent = e => { e.preventDefault(); e.stopPropagation(); };
    window.addEventListener("dragover", prevent);
    window.addEventListener("drop", prevent);
    return () => {
      window.removeEventListener("dragover", prevent);
      window.removeEventListener("drop", prevent);
    };
  }, []);

  // 5️⃣ Handle drag-drop and file selection
  const handleDrop = e => {
    e.preventDefault();
    handleUpload(e.dataTransfer.files);
  };

  // 6️⃣ Handle document preview (images, PDF, etc.)
  const handlePreview = (id, name) => {
    // Backend must serve files at /documents/download/:id
    const url = `${API_BASE}/documents/download/${id}`;
    setPreviewUrl({ url, name });
  };

  const closePreview = () => setPreviewUrl(null);

  // 7️⃣ Handle document delete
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
    }
  };

  // 8️⃣ File type check for preview
  const getFileType = (filename) => {
    if (!filename) return '';
    const ext = filename.split('.').pop().toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(ext)) return 'image';
    if (["pdf"].includes(ext)) return 'pdf';
    return 'other';
  };

  return (
    <div className="w-full min-h-screen bg-[#F6FFF6]">
      <div className="max-w-2xl mx-auto bg-white shadow p-6 rounded my-10">
        <h2 className="text-2xl font-bold mb-4 text-green-800">
          Upload Document
        </h2>
        {/* Company meta fields */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block font-medium text-green-900 mb-1">Region</label>
            <select
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={region}
              onChange={e => setRegion(e.target.value)}
            >
              <option value="us">US</option>
              <option value="eu">EU</option>
              <option value="apac">APAC</option>
            </select>
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">Company</label>
            <input
              type="text"
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={company}
              onChange={e => setCompany(e.target.value)}
              placeholder="Company name"
            />
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">Country</label>
            <input
              type="text"
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={country}
              onChange={e => setCountry(e.target.value)}
              placeholder="Country"
            />
          </div>
        </div>
        {/* Drag & drop area and file input */}
        <div
          className={`border-2 border-dashed border-green-300 rounded-lg p-8 mb-4 text-center cursor-pointer transition ${uploading ? "opacity-60" : "hover:bg-green-50"}`}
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
            {uploading
              ? "Uploading..."
              : "Drag & drop file, or click to select"}
          </span>
        </div>

        <h3 className="text-lg font-semibold mb-2 text-green-900">
          Your Uploaded Documents
        </h3>
        {/* Document table */}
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
                <tr key={doc.id}>
                  <td className="py-1 px-2">{doc.name}</td>
                  <td className="py-1 px-2">{doc.id}</td>
                  <td className="py-1 px-2 capitalize">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold
                      ${doc.status === "completed"
                        ? "bg-green-100 text-green-700"
                        : doc.status === "processing"
                        ? "bg-yellow-100 text-yellow-700"
                        : doc.status === "failed"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-700"
                      }`}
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
      {/* Preview Modal */}
      {previewUrl && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={closePreview}
        >
          <div className="bg-white rounded-lg p-4 max-w-2xl max-h-[80vh] overflow-auto relative" onClick={e => e.stopPropagation()}>
            <button className="absolute top-2 right-2 text-xl hover:text-red-500" onClick={closePreview}>×</button>
            <div className="mb-2 text-green-800 font-bold">{previewUrl.name}</div>
            {/* File type check for image/PDF */}
            {getFileType(previewUrl.name) === 'image' ? (
              <Image src={previewUrl.url} alt="Preview"
                width={600} // Set a width (px)
                height={400} // Set a height (px) 
                className="max-w-full max-h-[70vh]" 
                style={{ height: 'auto', width: '100%' }} // Optional, adjust as needed 
              />
            ) : getFileType(previewUrl.name) === 'pdf' ? (
              <embed src={previewUrl.url} type="application/pdf" width="600" height="500" />
            ) : (
              <a href={previewUrl.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                Open file in new tab
              </a>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

/*  Below code only for Frontend UI test on local host 3000 port without any backend running!

 set this key .env.local NEXT_PUBLIC_MOCK_MODE=true
/* # Key points:

1.handleUpload is now a dummy function that lets you test the UI only.
2. All backend code is commented out.
3. Handles file selection, drag-drop, preview (dummy), and delete (local only).
4. No backend fetches = no errors.   */ 


// Set your backend API base URL here or via NEXT_PUBLIC_API_BASE in .env
/* const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8000";

/**
 * Helper: Get a named cookie's value from document.cookie
 */
/* import React, { useEffect, useState, useRef } from "react";
function getCookie(name) {
  if (typeof document === "undefined") return "";
  const v = document.cookie.match('(^|;)\\s*' + name + '\\s*=\\s*([^;]+)');
  return v ? v.pop() : "";
}

export default function DocumentsPage() {
  // UI state
  const fileInput = useRef();
  // For frontend UI testing, set a dummy companyId
  const [companyId, setCompanyId] = useState("dummy-company-id");
  const [uploading, setUploading] = useState(false);
  const [region, setRegion] = useState("us");
  const [company, setCompany] = useState("");
  const [country, setCountry] = useState("");
  const [documents, setDocuments] = useState([]); // Each: { name, id, status, error }
  const [previewUrl, setPreviewUrl] = useState(null); // For modal preview

  // 1️⃣ On mount: Ensure company session/cookie exists!
  /*Summary here
Comment out backend fetches so your code does NOT try to connect.
Set a dummy companyId and simulate uploads for UI testing.
Restore the original code (uncomment) when you want to use the backend. */
  /*
  useEffect(() => {
    let cid = getCookie("company_id");
    if (!cid) {
      // Ask backend to create a company session and set cookie
      fetch(`${API_BASE}/company/create`, {
        method: "POST",
        credentials: "include",
      })
        .then(res => res.json())
        .then(data => {
          setCompanyId(data.company_id);
        });
    } else {
      setCompanyId(cid);
    }
  }, []);
  */
/*
  // 2️⃣ Handle file upload (simulate for UI only, no backend!)
  const handleUpload = async files => {
    setUploading(true);
    for (const file of files) {
      setDocuments(docs => [
        ...docs,
        {
          name: file.name,
          id: "session-" + Date.now() + Math.floor(Math.random() * 100000),
          status: "completed",
          error: null,
        },
      ]);
    }
    setUploading(false);
  };

  // 3️⃣ Prevent drag-and-drop from opening files in browser
  useEffect(() => {
    const prevent = e => { e.preventDefault(); e.stopPropagation(); };
    window.addEventListener("dragover", prevent);
    window.addEventListener("drop", prevent);
    return () => {
      window.removeEventListener("dragover", prevent);
      window.removeEventListener("drop", prevent);
    };
  }, []);

  // 4️⃣ Handle drag-drop and file selection
  const handleDrop = e => {
    e.preventDefault();
    handleUpload(e.dataTransfer.files);
  };

  // 5️⃣ Handle document preview (images, PDF, etc.)
  const handlePreview = (id, name) => {
    // Simulate preview: just show a placeholder image or link!
    setPreviewUrl({ url: "", name });
  };

  const closePreview = () => setPreviewUrl(null);

  // 6️⃣ Handle document delete (local only)
  const handleDelete = (id) => {
    setDocuments(docs => docs.filter(doc => doc.id !== id));
  };

  // 7️⃣ File type check for preview
  const getFileType = (filename) => {
    if (!filename) return '';
    const ext = filename.split('.').pop().toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(ext)) return 'image';
    if (["pdf"].includes(ext)) return 'pdf';
    return 'other';
  };

  return (
    <div className="w-full min-h-screen bg-[#F6FFF6]">
      <div className="max-w-2xl mx-auto bg-white shadow p-6 rounded my-10">
        <h2 className="text-2xl font-bold mb-4 text-green-800">
          Upload Document
        </h2>
        {/* Company meta fields ///}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block font-medium text-green-900 mb-1">Region</label>
            <select
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={region}
              onChange={e => setRegion(e.target.value)}
            >
              <option value="us">US</option>
              <option value="eu">EU</option>
              <option value="apac">APAC</option>
            </select>
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">Company</label>
            <input
              type="text"
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={company}
              onChange={e => setCompany(e.target.value)}
              placeholder="Company name"
            />
          </div>
          <div>
            <label className="block font-medium text-green-900 mb-1">Country</label>
            <input
              type="text"
              className="border border-green-300 rounded px-2 py-1 w-full"
              value={country}
              onChange={e => setCountry(e.target.value)}
              placeholder="Country"
            />
          </div>
        </div>
        {/* Drag & drop area and file input /////}
        <div
          className={`border-2 border-dashed border-green-300 rounded-lg p-8 mb-4 text-center cursor-pointer transition ${uploading ? "opacity-60" : "hover:bg-green-50"}`}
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
            {uploading
              ? "Uploading..."
              : "Drag & drop file, or click to select"}
          </span>
        </div>

        <h3 className="text-lg font-semibold mb-2 text-green-900">
          Your Uploaded Documents
        </h3>
        {/* Document table /////}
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
                <tr key={doc.id}>
                  <td className="py-1 px-2">{doc.name}</td>
                  <td className="py-1 px-2">{doc.id}</td>
                  <td className="py-1 px-2 capitalize">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold bg-green-100 text-green-700`}
                    >
                      {doc.status}
                    </span>
                  </td>
                  <td className="py-1 px-2">
                    {doc.error && (
                      <div className="text-red-500">{doc.error}</div>
                    )}
                  </td>
                  <td className="py-1 px-2 flex gap-2">
                    {/* Preview button only enabled if upload is completed /////}
                    <button
                      className="text-blue-600 underline mr-2 disabled:opacity-50"
                      onClick={() => handlePreview(doc.id, doc.name)}
                      disabled={doc.status !== "completed"}
                    >
                      Preview
                    </button>
                    {/* Delete button /////}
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
      {/* Preview Modal //////}
      {previewUrl && (
        <div
          className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
          onClick={closePreview}
        >
          <div className="bg-white rounded-lg p-4 max-w-2xl max-h-[80vh] overflow-auto relative" onClick={e => e.stopPropagation()}>
            <button className="absolute top-2 right-2 text-xl hover:text-red-500" onClick={closePreview}>×</button>
            <div className="mb-2 text-green-800 font-bold">{previewUrl.name}</div>
            <div className="text-gray-500 text-center">No preview (UI only demo)</div>
          </div>
        </div>
      )}
    </div>
  );
}



*/


