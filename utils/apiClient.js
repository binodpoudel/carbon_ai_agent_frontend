const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://your-api-url.com";

export async function queryAgent({ sessionId, documentId, query, chatHistory, meta }) {
  const res = await fetch(`${API_BASE_URL}/agent/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId, documentId, query, chatHistory, meta }),
  });
  if (!res.ok) throw new Error("Agent query failed");
  return res.json();
}

export async function uploadDocument(file) {
  const formData = new FormData();
  formData.append("file", file);
  const res = await fetch(`${API_BASE_URL}/documents/upload`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Document upload failed");
  return res.json();
}

// Example for factors endpoint (GET /factors)
export async function fetchFactors() {
  const res = await fetch(`${API_BASE_URL}/factors`);
  if (!res.ok) throw new Error("Fetching factors failed");
  return res.json();
}

// Example for dashboard endpoint (GET /dashboard/summary)
export async function fetchDashboardSummary() {
  const res = await fetch(`${API_BASE_URL}/dashboard/summary`);
  if (!res.ok) throw new Error("Fetching dashboard summary failed");
  return res.json();
}