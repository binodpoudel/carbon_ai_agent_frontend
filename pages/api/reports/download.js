/**
 * This API route proxies download requests from the frontend to your backend API.
 * It allows the frontend to use fetch("/api/reports/download?type=pdf|excel")
 * and receive the file (PDF or Excel) as a download response.
 */

export default async function handler(req, res) {
    if (req.method !== "GET") {
      res.status(405).json({ message: "Method not allowed" });
      return;
    }
  
    const { type } = req.query;
    if (!["pdf", "excel"].includes(type)) {
      res.status(400).json({ message: "Invalid type" });
      return;
    }
  
    // Use your backend API URL from .env.local
    const backendUrl = `${process.env.NEXT_PUBLIC_API_BASE}/reports/download?type=${type}`;
  
    try {
      const backendRes = await fetch(backendUrl, { method: "GET" });
  
      if (!backendRes.ok) {
        const text = await backendRes.text();
        res.status(backendRes.status).send(text);
        return;
      }
  
      // Set headers for file download
      const disposition =
        type === "pdf"
          ? 'attachment; filename="report.pdf"'
          : 'attachment; filename="report.xlsx"';
      res.setHeader("Content-Disposition", disposition);
      res.setHeader(
        "Content-Type",
        type === "pdf"
          ? "application/pdf"
          : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
  
      // Stream the backend file response to the frontend
      backendRes.body.pipe(res);
    } catch (error) {
      res.status(500).json({ message: "Download failed", error: error.message });
    }
  }