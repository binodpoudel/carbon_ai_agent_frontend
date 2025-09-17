import React, { useEffect, useState, useRef } from "react";
import {
  Box, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, CircularProgress, Alert, Typography
} from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// Import API functions from centralized API client
import { fetchDocuments, fetchDocumentStatus } from "../utils/apiClient";

// No need for API_BASE here; it's managed inside apiClient.js

/**
 * DocumentList component
 * - Table of uploaded documents
 * - Polls /documents/{id} for status every 2.5s
 * - Accepts refreshKey prop for reload after upload
 */
export default function DocumentList({ refreshKey }) {
  const [documents, setDocuments] = useState([]);
  const [statuses, setStatuses] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const pollRef = useRef(null);

  useEffect(() => {
    let didCancel = false;
    (async () => {
      try {
        // Fetch all documents via centralized API function
        const docs = await fetchDocuments();
        if (!didCancel) {
          setDocuments(docs);
          setLoading(false);
          // Poll for document status every 2.5 seconds
          if (pollRef.current) clearInterval(pollRef.current);
          pollRef.current = setInterval(async () => {
            const statusUpdates = {};
            for (const doc of docs) {
              try {
                statusUpdates[doc.documentId] = await fetchDocumentStatus(doc.documentId);
              } catch { }
            }
            setStatuses(prev => ({ ...prev, ...statusUpdates }));
          }, 2500);
        }
      } catch (err) {
        if (!didCancel) {
          setError(err.toString());
          setLoading(false);
        }
      }
    })();
    return () => {
      didCancel = true;
      pollRef.current && clearInterval(pollRef.current);
    };
  }, [refreshKey]);

  return (
    <Box>
      {loading ? <CircularProgress sx={{ mt: 4 }} /> : error ? <Alert severity="error">{error}</Alert> : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Document ID</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Session ID</TableCell>
                <TableCell>File Name</TableCell>
                <TableCell>Last Updated</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {documents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={5} align="center">No uploaded documents yet.</TableCell>
                </TableRow>
              ) : documents.map(doc => (
                <TableRow key={doc.documentId}>
                  <TableCell>{doc.documentId}</TableCell>
                  <TableCell>
                    {statuses[doc.documentId]?.status || "Pending"}
                    {statuses[doc.documentId]?.status === "completed" && <CheckCircleIcon color="success" sx={{ ml: 1, fontSize: 18 }} />}
                    {statuses[doc.documentId]?.status === "processing" && <CircularProgress size={15} sx={{ ml: 1 }} />}
                  </TableCell>
                  <TableCell>{statuses[doc.documentId]?.sessionId || ""}</TableCell>
                  <TableCell>{doc.fileName || ""}</TableCell>
                  <TableCell>{statuses[doc.documentId]?.lastUpdated || ""}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Box>
  );
}

/*
  ===Notes ===

  - All API logic for fetching documents and their status is now in utils/apiClient.js.
  - The base API URL is controlled by the environment variable (NEXT_PUBLIC_API_BASE) inside apiClient.js.
  - Do NOT use hardcoded URLs or direct fetch here.
  - For new document-related endpoints, add a function in apiClient.js and import it here.
  - This pattern makes switching backends and maintaining code much easier!
*/