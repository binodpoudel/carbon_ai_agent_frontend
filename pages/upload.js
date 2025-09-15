import React, { useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import DocumentUpload from "../components/DocumentUpload";
import DocumentList from "../components/DocumentList";

/**
 * Dashboard Upload page & Document List
 * - Combines upload panel and document list panel.
 * - Handles refresh after upload so list updates.
 */
export default function UploadPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 900, mx: "auto", mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Document Upload</Typography>
        <DocumentUpload onUploadSuccess={() => setRefreshKey((k) => k + 1)} />
      </Paper>
      <Paper sx={{ p: 3, maxWidth: 900, mx: "auto" }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Uploaded Documents</Typography>
        <DocumentList refreshKey={refreshKey} />
      </Paper>
    </Box>
  );
}