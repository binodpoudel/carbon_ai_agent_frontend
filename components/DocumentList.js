import React, { useEffect, useState, useRef } from "react";
import {
  Box, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, CircularProgress, Alert, Typography
} from "@mui/material";
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const API_BASE = "https://your-backend-url.com";

/**
 * DocumentList component
 * - Table of uploaded documents
 * - Polls /documents/{id} for status every 2.5s
 * - Accepts refreshKey prop for reload after upload
 */
async function fetchDocuments() {
  const res = await fetch(`${API_BASE}/documents/list`);
  if (!res.ok) throw new Error("Failed to fetch document list");
  return res.json();
}

async function fetchDocumentStatus(documentId) {
  const res = await fetch(`${API_BASE}/documents/${documentId}`);
  if (!res.ok) throw new Error("Failed to fetch document status");
  return res.json();
}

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
        const docs = await fetchDocuments();
        if (!didCancel) {
          setDocuments(docs);
          setLoading(false);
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