import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  CircularProgress,
  Alert,
  List,
  ListItem,
  ListItemText
} from "@mui/material";
// Import the API function from utils/apiClient.js to keep API logic centralized
import { queryAgent } from "../utils/apiClient";

// No need for API_BASE here; it's handled inside apiClient.js

export default function Chat() {
  // State variables for chat messages, user input, loading spinner, and error display
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Handles sending a message to the backend AI agent
  const handleSend = async () => {
    // Don't send empty messages
    if (!input.trim()) return;

    setLoading(true);
    setError("");

    // Compose the message history with the new user input
    const newMessages = [...messages, { role: "user", text: input }];

    try {
      // Call the backend via the centralized API client function
      // This ensures the correct API URL is always used (from environment variable)
      const data = await queryAgent({
        query: input,
        chatHistory: newMessages.map(m => ({ role: m.role, text: m.text }))
      });

      // Add the agent's response to the chat
      setMessages([...newMessages, { role: "assistant", text: data.finalAnswer }]);
      setInput(""); // Clear input field
    } catch (err) {
      // Display any error encountered during the fetch
      setError(err.toString());
    } finally {
      setLoading(false); // Always stop loading spinner
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", p: 4, background: "#f5f8ef" }}>
      <Paper sx={{ p: 3, maxWidth: 600, mx: "auto" }}>
        <Typography variant="h4" sx={{ mb: 2 }}>
          Agent Chat
        </Typography>
        {/* Display chat history */}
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
        {/* Input box for user message */}
        <TextField
          fullWidth
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask something..."
          sx={{ mb: 2 }}
          disabled={loading}
        />
        {/* Send button (shows spinner while loading) */}
        <Button
          variant="contained"
          onClick={handleSend}
          disabled={loading || !input.trim()}
        >
          {loading ? <CircularProgress size={20} /> : "Send"}
        </Button>
        {/* Show error if there is one */}
        {error && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {error}
          </Alert>
        )}
      </Paper>
    </Box>
  );
}

/*
  ===Notes ===

  - All API logic for querying the agent is now in utils/apiClient.js (see queryAgent).
  - The base API URL is always taken from the environment variable (NEXT_PUBLIC_API_BASE) inside apiClient.js.
  - This makes it easy to switch between local, staging, and production backends without changing code.
  - If you need to adjust API endpoints or add more features, do it in apiClient.js and simply import the function here.
  - This pattern reduces errors and avoids hardcoded URLs everywhere in the codebase.
*/