import React from "react";
import { Box, Typography } from "@mui/material";

export default function ChatHistory({ messages }) {
  return (
    <Box
      sx={{
        minHeight: { xs: 80, md: 120 },
        maxHeight: { xs: 170, md: 240 },
        overflowY: "auto",
        mb: 3,
        bgcolor: "#f6f7fb",
        borderRadius: 2,
        px: 2,
        py: 2,
      }}
    >
      {messages.length === 0 ? (
        <Typography color="text.secondary" fontStyle="italic" fontSize={20} textAlign="center">
          No messages yet. Start the conversation!
        </Typography>
      ) : (
        messages.map((msg, idx) => (
          <Box key={idx} sx={{ textAlign: msg.sender === "user" ? "right" : "left", my: 1 }}>
            <Box
              sx={{
                display: "inline-block",
                bgcolor: msg.sender === "ai" ? "#E3F2FD" : "#C8E6C9",
                px: 2,
                py: 1.5,
                borderRadius: 2,
                maxWidth: "85%",
                fontSize: 18,
                wordBreak: "break-word",
              }}
            >
              {msg.text}
            </Box>
          </Box>
        ))
      )}
    </Box>
  );
}