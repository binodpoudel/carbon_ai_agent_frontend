import React, { useState } from "react";
import { Box, Typography, Paper } from "@mui/material";
import AIChatInput from "../components/AIChatInput";
import ChatHistory from "../components/ChatHistory";
import { queryAgent, uploadDocument } from "../utils/apiClient";

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [documentId, setDocumentId] = useState(null);

  const handleSend = async (msg) => {
    if (!msg.trim()) return;
    setLoading(true);
    const userMsg = { sender: "user", text: msg };
    setMessages((prev) => [...prev, userMsg]);
    const chatHistory = [
      ...messages,
      { role: "user", text: msg }
    ].map((m) => ({
      role: m.sender === "ai" ? "assistant" : "user",
      text: m.text,
    }));
    try {
      const response = await queryAgent({
        sessionId,
        documentId,
        query: msg,
        chatHistory,
        meta: {},
      });
      setSessionId(response.sessionId);
      if (response.finalAnswer) {
        setMessages((prev) => [
          ...prev,
          { sender: "ai", text: response.finalAnswer }
        ]);
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Error: Unable to get response." }
      ]);
    }
    setInput("");
    setLoading(false);
  };

  const handleFileUpload = async (file) => {
    setLoading(true);
    try {
      const response = await uploadDocument(file);
      setDocumentId(response.documentId);
      setSessionId(response.sessionId);
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: `Document uploaded: ${file.name}` }
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { sender: "ai", text: "Error uploading document." }
      ]);
    }
    setLoading(false);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#E8F5E9 0%, #FFFDE7 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 1, md: 6 },
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: { xs: 2, sm: 4, md: 6 },
          borderRadius: 4,
          width: { xs: "98vw", md: "80vw" },
          maxWidth: "1000px",
          mx: "auto",
          textAlign: "center",
        }}
      >
        <Box sx={{ mb: 2, display: "flex", alignItems: "center", justifyContent: "center", gap: 1 }}>
          <Box
            sx={{
              bgcolor: "#2E7D32",
              width: 24,
              height: 24,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ color: "white", fontSize: 17, fontWeight: 700 }}>✓</span>
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 500, color: "#2E7D32", fontSize: 18 }}>
            AI Assistant
          </Typography>
        </Box>
        <Typography variant="h4" component="h1" color="primary" gutterBottom sx={{ fontWeight: 700 }}>
          Carbon AI Assistant
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 3, fontSize: { xs: 17, md: 19 } }}>
          Get instant answers, tips, and guidance on sustainability, emissions, and climate action.<br />
          Chat with your personal AI assistant below!
        </Typography>
        <ChatHistory messages={messages} />
        <Box sx={{ width: { xs: "100%", md: "80%" }, mx: "auto" }}>
          <AIChatInput
            value={input}
            onChange={setInput}
            onSend={handleSend}
            onFileUpload={handleFileUpload}
            disabled={loading}
          />
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ mt: 3, display: "block", fontSize: 16 }}>
          Powered by CarbonAgents AI & Omdena
        </Typography>
      </Paper>
    </Box>
  );
}