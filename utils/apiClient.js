/*
  Centralized API Client for CarbonAgents Frontend

  - All backend API calls should go through this file.
  - Uses the API base URL set in the environment variable (NEXT_PUBLIC_API_BASE).
  - This makes it easy to switch between local, staging, and production backends without code changes.
  - If NEXT_PUBLIC_API_BASE is missing, a placeholder URL ("https://your-api-url.com") is used as a fallback.
  - To connect to your real backend, set NEXT_PUBLIC_API_BASE in your `.env.local` or on your deployment platform (e.g., Vercel).
*/

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE || "https://your-api-url.com";

/**
 * Query the AI agent with an optional session, document, question, and chat history.
 * Used for chat, dashboard, and factors.
 * @param {Object} params
 * @param {string} [params.sessionId] - Optional session identifier
 * @param {string} [params.documentId] - Optional document identifier
 * @param {string} params.query - The user's question/input
 * @param {Array} [params.chatHistory] - Array of previous messages [{role, text}]
 * @param {Object} [params.meta] - Any extra metadata
 * @returns {Promise<Object>} API response (e.g., finalAnswer, sessionId, etc.)
 */
export async function queryAgent({ sessionId, documentId, query, chatHistory, meta }) {
  const res = await fetch(`${API_BASE_URL}/agent/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, documentId, query, chatHistory, meta }),
  });
  if (!res.ok) throw new Error("Agent query failed");
  return res.json();
}

/**
 * Upload a document file to the backend for analysis.
 * @param {FormData|File} file - FormData (with file and region) or a File object
 * @returns {Promise<Object>} API response (e.g., documentId, sessionId)
 */
export async function uploadDocument(file) {
  // Allow both File and FormData. If File, wrap in FormData.
  let formData;
  if (file instanceof FormData) {
    formData = file;
  } else {
    formData = new FormData();
    formData.append("file", file);
  }
  const res = await fetch(`${API_BASE_URL}/documents/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Document upload failed");
  return res.json();
}

/**
 * Fetch emission factors from the backend.
 * This may be used for populating charts and lists.
 * @returns {Promise<Object>} API response (e.g., { calculationResults: [...] })
 */
export async function fetchFactors() {
  const res = await fetch(`${API_BASE_URL}/factors`);
  if (!res.ok) throw new Error("Fetching factors failed");
  return res.json();
}

/**
 * Fetch dashboard summary data from the backend.
 * @returns {Promise<Object>} API response with dashboard summary info
 */
export async function fetchDashboardSummary() {
  const res = await fetch(`${API_BASE_URL}/dashboard/summary`);
  if (!res.ok) throw new Error("Fetching dashboard summary failed");
  return res.json();
}

/**
 * Fetch the list of uploaded documents.
 * @returns {Promise<Array>} List of uploaded documents
 */
export async function fetchDocuments() {
  const res = await fetch(`${API_BASE_URL}/documents/list`);
  if (!res.ok) throw new Error("Failed to fetch document list");
  return res.json();
}

/**
 * Fetch the processing status of a specific document by ID.
 * @param {string} documentId - The document's unique identifier
 * @returns {Promise<Object>} Status of the document (e.g., processing, completed)
 */
export async function fetchDocumentStatus(documentId) {
  const res = await fetch(`${API_BASE_URL}/documents/${documentId}`);
  if (!res.ok) throw new Error("Failed to fetch document status");
  return res.json();
}

/*
  === Notes ===

  - All backend/API logic should be added here and imported wherever needed.
  - Never use hardcoded URLs or raw fetch in your components/pages.
  - This keeps our code DRY, easier to maintain, and ready for future backend/API changes.
  - For new API endpoints, add a function here and import it in your component.
*/