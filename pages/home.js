import React, { useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import AIChatInput from '../components/AIChatInput';

export default function Home() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async (msg) => {
    if (!msg.trim()) return;
    setLoading(true);
    setMessages(prev => [...prev, { sender: 'user', text: msg }]);
    setInput('');
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [...prev, { sender: 'ai', text: `AI: This is a demo response to "${msg}"` }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg,#E8F5E9 0%, #FFFDE7 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        px: { xs: 1, md: 6 },
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: { xs: 2, sm: 4, md: 6 },
          borderRadius: 4,
          width: { xs: '98vw', md: '80vw' },
          maxWidth: '1000px',
          mx: 'auto',
          textAlign: 'center',
        }}
      >
        {/* Header */}
        <Box sx={{ mb: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
          <Box sx={{
            bgcolor: '#2E7D32',
            width: 24,
            height: 24,
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <span style={{ color: 'white', fontSize: 17, fontWeight: 700 }}>✓</span>
          </Box>
          <Typography variant="subtitle1" sx={{ fontWeight: 500, color: '#2E7D32', fontSize: 18 }}>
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

        {/* Chat history */}
        <Box
          sx={{
            minHeight: { xs: 80, md: 120 },
            maxHeight: { xs: 170, md: 240 },
            overflowY: 'auto',
            mb: 3,
            px: 0.5,
            py: 1,
            bgcolor: '#f6f7fb',
            borderRadius: 2,
            textAlign: 'left',
            display: 'flex',
            alignItems: 'center',
            justifyContent: messages.length ? 'flex-start' : 'center'
          }}
        >
          {messages.length === 0 ? (
            <Typography color="text.secondary" fontStyle="italic" fontSize={20} textAlign="center" width="100%">
              No messages yet. Start the conversation!
            </Typography>
          ) : (
            <Box width="100%">
              {messages.map((msg, idx) => (
                <Box key={idx} sx={{
                  textAlign: msg.sender === 'user' ? 'right' : 'left',
                  my: 1,
                }}>
                  <Box sx={{
                    display: 'inline-block',
                    bgcolor: msg.sender === 'ai' ? '#E3F2FD' : '#C8E6C9',
                    px: 2,
                    py: 1.5,
                    borderRadius: 2,
                    maxWidth: '85%',
                    fontSize: 18,
                    wordBreak: 'break-word',
                  }}>
                    {msg.text}
                  </Box>
                </Box>
              ))}
            </Box>
          )}
        </Box>

        {/* AI chat input */}
        <Box sx={{ width: { xs: '100%', md: '80%' }, mx: 'auto' }}>
          <AIChatInput
            value={input}
            onChange={setInput}
            onSend={handleSend}
            disabled={loading}
          />
        </Box>

        <Typography variant="caption" color="text.secondary" sx={{ mt: 3, display: 'block', fontSize: 16 }}>
          Powered by CarbonAgents AI & Omdena
        </Typography>
      </Paper>
    </Box>
  );
}