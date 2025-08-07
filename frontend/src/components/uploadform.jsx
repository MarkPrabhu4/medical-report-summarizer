// src/components/UploadForm.jsx
import { useState } from 'react';
import { Box, Button, Typography, CircularProgress } from '@mui/material';

function UploadForm({ onSummary }) {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setError("");
  };

  const handleSubmit = async () => {
    if (!file || !file.name.endsWith(".pdf")) {
      setError("Please upload a valid PDF file.");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("http://localhost:8000/summarize/", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok) {
        onSummary(data.summary);
      } else {
        setError(data.error || "Something went wrong.");
      }
    } catch (err) {
      setError("Could not connect to server.");
    }

    setLoading(false);
  };

  return (
    <Box
      sx={{
        p: 4,
        backgroundColor: "white",
        borderRadius: 2,
        boxShadow: 3,
        maxWidth: 500,
        mx: "auto",
        mt: 6,
        textAlign: "center",
      }}
    >
      <Typography variant="h5" gutterBottom>
        🏥 Upload Medical Report (PDF)
      </Typography>

      <input
        type="file"
        accept=".pdf"
        onChange={handleFileChange}
        style={{ marginBottom: "1rem" }}
      />

      <Button variant="contained" onClick={handleSubmit} disabled={loading}>
        {loading ? <CircularProgress size={24} /> : "Summarize"}
      </Button>

      {error && (
        <Typography color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}

export default UploadForm;
