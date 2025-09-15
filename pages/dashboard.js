import React, { useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import DocumentUpload from "../components/DocumentUpload";
import DocumentList from "../components/DocumentList";

/**
 * Dashboard Upload page & Document List (fully functional)
 * - Upload UI (drag & drop, region select, backend POST)
 * - Document list with status polling
 * - All visible in dashboard card/panel
 */
export default function DashboardPage() {
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 900, mx: "auto", mb: 4 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Dashboard Upload & Documents</Typography>
        {/* Upload UI */}
        <DocumentUpload onUploadSuccess={() => setRefreshKey((k) => k + 1)} />
        <Box sx={{ mt: 5 }}>
          <Typography variant="h5" sx={{ mb: 2 }}>Uploaded Documents</Typography>
          {/* Document List UI */}
          <DocumentList refreshKey={refreshKey} />
        </Box>
      </Paper>
    </Box>
  );
}