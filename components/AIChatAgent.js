import React, { useState } from 'react';
import { Box, Typography } from '@mui/material';

const placeholderTexts = [
  "How can I lower my carbon footprint?",
  "What’s the impact of electric vehicles?",
  "Suggest ways to make my business more sustainable.",
  "What are the best practices for reducing energy use?",
  "Ask me anything about climate action!",
  "Type your question about carbon emissions…",
  "How do I offset my travel emissions?",
  "What data do I need to track my footprint?"
];

function getRandomPlaceholder() {
  return placeholderTexts[Math.floor(Math.random() * placeholderTexts.length)];
}

export default function AIChatAgent() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'user', text: input }]);
    setLoading(true);

    // Replace with your actual API call
    const response = await fetch('/api/ask-ai', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ question: input })
    });
    const data = await response.json();

    setMessages(msgs => [...msgs, { sender: 'ai', text: data.answer }]);
    setInput('');
    setLoading(false);
  };

  return (
    <Box>
      <Box sx={{
        maxHeight: 220,
        overflowY: 'auto',
        background: '#f9f9fa',
        borderRadius: 2,
        px: 2,
        py: 1,
        mb: 2,
        minHeight: 80
      }}>
        {messages.length === 0 && (
          <Typography color="text.secondary" fontStyle="italic">
            No messages yet. Start the conversation!
          </Typography>
        )}
        {messages.map((msg, idx) => (
          <Box key={idx} sx={{
            textAlign: msg.sender === 'user' ? 'right' : 'left',
            my: 1
          }}>
            <Box sx={{
              display: 'inline-block',
              bgcolor: msg.sender === 'ai' ? '#E3F2FD' : '#C8E6C9',
              px: 1.5, py: 1,
              borderRadius: 2,
              maxWidth: '80%',
              fontSize: 16
            }}>
              {msg.text}
            </Box>
          </Box>
        ))}
        {loading && (
          <Typography color="text.disabled" mt={1}>AI is thinking...</Typography>
        )}
      </Box>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder={getRandomPlaceholder()}
          style={{
            flex: 1,
            padding: '10px 14px',
            fontSize: 16,
            borderRadius: 10,
            border: '1px solid #dbdbdb',
            marginRight: 8
          }}
          disabled={loading}
          onKeyDown={e => { if (e.key === 'Enter') handleSend(); }}
        />
        <button
          onClick={handleSend}
          style={{
            background: '#2E7D32',
            color: '#fff',
            border: 'none',
            borderRadius: 10,
            padding: '10px 20px',
            cursor: 'pointer',
            fontWeight: 'bold'
          }}
          disabled={loading || !input.trim()}
        >
          Send
        </button>
      </Box>
    </Box>
  );
}