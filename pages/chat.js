import React, { useState } from "react";
import {
  Box, Paper, Typography, TextField, Button, CircularProgress, Alert, List, ListItem, ListItemText
} from "@mui/material";

const API_BASE = "https://your-backend-url.com";

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Send message to agent
  const handleSend = async () => {
    if (!input.trim()) return;
    setLoading(true); setError("");
    const newMessages = [...messages, { role: "user", text: input }];
    fetch(`${API_BASE}/agent/query`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: input,
        chatHistory: newMessages.map(m => ({ role: m.role, text: m.text }))
      })
    })
      .then(res => res.ok ? res.json() : Promise.reject("Agent query failed"))
      .then(data => {
        // Add agent response to chat
        setMessages([...newMessages, { role: "assistant", text: data.finalAnswer }]);
        setInput("");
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
        <Typography variant="h4" sx={{ mb: 2 }}>Agent Chat</Typography>
        <List sx={{ mb: 2 }}>
          {messages.map((msg, idx) => (
            <ListItem key={idx} alignItems="flex-start">
              <ListItemText
                primary={msg.role === "user" ? "You" : "Agent"}
                secondary={msg.text}
              />
            </ListItem>
          ))}
        </List>
        <TextField
          fullWidth
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask something..."
          sx={{ mb: 2 }}
          disabled={loading}
        />
        <Button variant="contained" onClick={handleSend} disabled={loading || !input.trim()}>
          {loading ? <CircularProgress size={20} /> : "Send"}
        </Button>
        {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
      </Paper>
    </Box>
  );
}