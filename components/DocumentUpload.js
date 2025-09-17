import React, { useState } from "react";
import {
  Box, Button, CircularProgress, Alert, Input,
  MenuItem, Select, FormControl, InputLabel, Snackbar, IconButton, Typography
} from "@mui/material";
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DeleteIcon from '@mui/icons-material/Delete';
// Import the API function from utils/apiClient.js to keep API logic centralized
import { uploadDocument } from "../utils/apiClient";

// No need for API_BASE here; it's handled inside apiClient.js

/**
 * DocumentUpload component
 * - Drag & drop or file input
 * - Region select
 * - Calls backend on upload (now through utils/apiClient.js)
 * - Shows response (sessionId, documentId)
 * - Notifies parent with onUploadSuccess for list refresh
 */
export default function DocumentUpload({ onUploadSuccess }) {
  // States for file, region, preview, loading, result, error, snackbar
  const [file, setFile] = useState(null);
  const [region, setRegion] = useState("");
  const [previewUrl, setPreviewUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  // Handle file selection from file input
  const handleFileChange = e => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPreviewUrl(selectedFile ? URL.createObjectURL(selectedFile) : "");
    setResult(null);
    setError("");
  };

  // Handle drag & drop file
  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const droppedFile = e.dataTransfer.files[0];
      setFile(droppedFile);
      setPreviewUrl(URL.createObjectURL(droppedFile));
      setResult(null);
      setError("");
    }
  };

  // Remove selected file
  const removeFile = () => {
    setFile(null);
    setPreviewUrl("");
    setResult(null);
    setError("");
  };

  // Handle region select
  const handleRegionChange = e => setRegion(e.target.value);

  // Upload file to backend using centralized API function
  const handleUpload = async () => {
    if (!file) { setError("No file selected"); return; }
    if (!region) { setError("Please select a region."); return; }
    setLoading(true); setResult(null); setError("");
    try {
      // Construct form data with file and region
      const formData = new FormData();
      formData.append("file", file);
      formData.append("region", region);
      // Call backend via centralized API client
      const data = await uploadDocument(formData);
      setResult(data);
      setSnackbarOpen(true);
      // Notify parent to refresh document list
      onUploadSuccess && onUploadSuccess(data);
    } catch (err) {
      setError(err.toString());
    } finally {
      setLoading(false);
    }
  };

  // Snackbar close handler
  const handleSnackbarClose = () => setSnackbarOpen(false);

  return (
    <Box>
      {/* Drag & drop/file input */}
      <Box
        onDrop={handleDrop}
        onDragOver={e => e.preventDefault()}
        sx={{
          border: "2px dashed #81C784",
          px: 4, py: 3, mb: 2,
          borderRadius: 2,
          textAlign: "center",
          bgcolor: "#f9fbe7",
          cursor: "pointer",
          position: "relative"
        }}
      >
        <CloudUploadIcon sx={{ fontSize: 40, color: "#388E3C" }} />
        <Typography>Drag & drop file here or select below</Typography>
        <Input type="file" onChange={handleFileChange} sx={{ mt: 1 }} />
        {file && (
          <Box sx={{ mt: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 2 }}>
            <Typography variant="body2">{file.name}</Typography>
            <IconButton onClick={removeFile}><DeleteIcon color="error" /></IconButton>
          </Box>
        )}
        {/* Preview for images/PDFs */}
        {previewUrl && (
          <Box sx={{ mt: 1, textAlign: "center" }}>
            <img alt="preview" src={previewUrl} style={{ maxHeight: 120, maxWidth: "95%", objectFit: "contain", borderRadius: 4, boxShadow: "0 2px 8px #eee" }} />
          </Box>
        )}
      </Box>
      {/* Region select dropdown */}
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel>Region</InputLabel>
        <Select value={region} label="Region" onChange={handleRegionChange}>
          <MenuItem value=""><em>None</em></MenuItem>
          <MenuItem value="EU">EU</MenuItem>
          <MenuItem value="US">US</MenuItem>
          <MenuItem value="Global">Global</MenuItem>
        </Select>
      </FormControl>
      {/* Upload button */}
      <Button
        variant="contained"
        onClick={handleUpload}
        disabled={loading || !file || !region}
        sx={{ mb: 2, py: 1.2, fontWeight: 600, fontSize: 16, backgroundColor: "#388E3C", "&:hover": { backgroundColor: "#2E7D32" } }}
        startIcon={<CloudUploadIcon />}
      >
        {loading ? <CircularProgress size={22} /> : "Start Upload"}
      </Button>
      {/* Success and error feedback */}
      {result && (
        <Alert severity="success" sx={{ mt: 2 }}>
          Uploaded! DocumentId: <b>{result.documentId}</b>, SessionId: <b>{result.sessionId}</b>
        </Alert>
      )}
      {error && <Alert severity="error">{error}</Alert>}
      {/* Snackbar for upload */}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={4000}
        onClose={handleSnackbarClose}
        message="Document uploaded successfully!"
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      />
    </Box>
  );
}

/*
  ===Notes ===

  - All API logic for uploading documents is now in utils/apiClient.js (see uploadDocument).
  - The base API URL is set by the environment variable (NEXT_PUBLIC_API_BASE) inside apiClient.js.
  - Do NOT use hardcoded URLs or direct fetch here.
  - For new upload-related endpoints, add a function in apiClient.js and import it here.
  - This pattern makes switching backends and maintaining code much easier!
*/