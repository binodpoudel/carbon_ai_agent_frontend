import { useEffect, useState } from "react";

// Custom hook for polling document status
export function useDocumentStatus(session_id) {
  const [status, setStatus] = useState("processing");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!session_id) return;
    let attempts = 0;
    let cancelled = false;

    const poll = async () => {
      try {
        const res = await fetch(`/api/documents/${session_id}`);
        if (!res.ok) throw new Error("Status check failed");
        const data = await res.json();
        if (cancelled) return;
        setStatus(data.status);
        setError(null);
        if (!["completed", "failed"].includes(data.status)) {
          setTimeout(poll, 2000);
        }
      } catch (err) {
        attempts++;
        if (cancelled) return;
        if (attempts >= 5) {
          setStatus("failed");
          setError("Could not check status. Please try again later.");
        } else {
          setTimeout(poll, 2000);
        }
      }
    };
    poll();

    // Cleanup on unmount
    return () => { cancelled = true; };
  }, [session_id]);

  return { status, error };
}