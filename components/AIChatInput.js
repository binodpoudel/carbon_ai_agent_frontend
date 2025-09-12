import React, { useRef } from "react";
import { Paper, InputBase, IconButton, Typography, Button } from "@mui/material";
import AttachFileIcon from "@mui/icons-material/AttachFile";
import SendIcon from "@mui/icons-material/Send";

export default function AIChatInput({ value, onChange, onSend, onFileUpload, disabled }) {
  const fileInputRef = useRef();

  const handleAttach = (event) => {
    const file = event.target.files[0];
    if (file && onFileUpload) onFileUpload(file);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        px: { xs: 2, md: 4 },
        py: { xs: 1.5, md: 2 },
        borderRadius: 3,
        width: "100%",
        maxWidth: "none",
        mx: "auto",
        mt: 1,
      }}
    >
      <InputBase
        sx={{
          flex: 1,
          fontSize: { xs: 19, md: 24 },
          bgcolor: "#f5f5f7",
          borderRadius: 2,
          px: 2,
          py: 2,
          minHeight: { xs: 54, md: 70 },
        }}
        placeholder="How can I help you?"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        multiline
        maxRows={8}
        disabled={disabled}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey && !disabled) {
            e.preventDefault();
            onSend(value);
          }
        }}
      />
      <input type="file" hidden ref={fileInputRef} onChange={handleAttach} />
      <IconButton
        aria-label="attach"
        onClick={() => fileInputRef.current.click()}
        sx={{ mx: 1 }}
        disabled={disabled}
      >
        <AttachFileIcon fontSize="large" />
        <Typography variant="body1" sx={{ ml: 0.5, fontWeight: 500 }}>
          Attach
        </Typography>
      </IconButton>
      <Button
        variant="contained"
        color="primary"
        sx={{
          px: { xs: 2, md: 3 },
          py: { xs: 1, md: 2 },
          borderRadius: 2,
          fontWeight: 600,
          fontSize: { xs: 17, md: 21 },
          minHeight: { xs: 44, md: 56 },
          minWidth: { xs: 90, md: 120 },
        }}
        endIcon={<SendIcon />}
        onClick={() => onSend(value)}
        disabled={!value.trim() || disabled}
      >
        Send
      </Button>
    </Paper>
  );
}