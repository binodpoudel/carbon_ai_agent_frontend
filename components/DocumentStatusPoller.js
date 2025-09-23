import React, { useEffect, useState } from "react";

export function useDocumentStatus(session_id) {
  const [status, setStatus] = useState("processing");
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!session_id) return;
    let attempts = 0;
    const poll = async () => {
      try {
        const res = await fetch(`/api/documents/${session_id}`);
        if (!res.ok) throw new Error("Status check failed");
        const data = await res.json();
        setStatus(data.status);
        setError(null);
        if (!["completed", "failed"].includes(data.status)) {
          setTimeout(poll, 2000);
        }
      } catch (err) {
        attempts++;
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
    return () => {};
  }, [session_id]);

  return { status, error };
}