import React, { useState } from "react";
import {
  Box, Paper, Typography, Button, CircularProgress, Alert, Input
} from "@mui/material";

const API_BASE = "https://your-backend-url.com";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const handleFileChange = e => {
    setFile(e.target.files[0]);
    setResult(null);
    setError("");
  };

  const handleUpload = async () => {
    if (!file) { setError("No file selected"); return; }
    setLoading(true); setResult(null); setError("");
    const formData = new FormData();
    formData.append("file", file);
    fetch(`${API_BASE}/documents/upload`, {
      method: "POST",
      body: formData
    })
      .then(res => res.ok ? res.json() : Promise.reject("Upload failed"))
      .then(data => {
        setResult(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.toString());
        setLoading(false);
      });
  };

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Upload Document</Typography>
        <Input type="file" onChange={handleFileChange} sx={{ mb: 2 }} />
        <Button variant="contained" onClick={handleUpload} disabled={loading || !file} sx={{ mb: 2 }}>
          {loading ? <CircularProgress size={20} /> : "Upload"}
        </Button>
        {result && (
          <Alert severity="success" sx={{ mt: 2 }}>
            Uploaded! DocumentId: <b>{result.documentId}</b>, SessionId: <b>{result.sessionId}</b>
          </Alert>
        )}
        {error && <Alert severity="error">{error}</Alert>}
      </Paper>
    </Box>
  );
}