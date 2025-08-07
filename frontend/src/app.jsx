import React, { useState } from 'react';
import {
  Box,
  Button,
  Typography,
  CircularProgress,
  Container,
  Paper,
} from '@mui/material';

function App() {
  const [file, setFile] = useState(null);
  const [summary, setSummary] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setSummary('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) return;

    setLoading(true);
    setError('');

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('http://127.0.0.1:8000/summarize/', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        setSummary(data.summary);
      } else {
        setError(data.error || 'An error occurred.');
      }
    } catch (err) {
      setError('Failed to connect to backend.');
    }

    setLoading(false);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 6 }}>
      <Paper elevation={3} sx={{ p: 4 }}>
        <Typography variant="h4" gutterBottom textAlign="center" color="primary">
          🏥 Medical Report Summarizer
        </Typography>

        <form onSubmit={handleSubmit}>
          <input type="file" accept="application/pdf" onChange={handleFileChange} />
          <Button
            variant="contained"
            type="submit"
            sx={{ ml: 2, mt: 1 }}
            disabled={loading}
          >
            {loading ? <CircularProgress size={20} /> : 'Summarize'}
          </Button>
        </form>

        {summary && (
          <Box mt={4}>
            <Typography variant="h6">📝 Summary:</Typography>
            <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', mt: 1 }}>
              {summary}
            </Typography>
          </Box>
        )}

        {error && (
          <Typography color="error" mt={2}>
            <strong>Error:</strong> {error}
          </Typography>
        )}
      </Paper>
    </Container>
  );
}

export default App;
