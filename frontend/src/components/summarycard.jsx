// src/components/SummaryCard.jsx
import { Box, Typography } from "@mui/material";

function SummaryCard({ summary }) {
  return (
    <Box
      sx={{
        mt: 4,
        mx: "auto",
        p: 3,
        maxWidth: 600,
        backgroundColor: "#E0F7FA",
        borderRadius: 2,
        boxShadow: 1,
      }}
    >
      <Typography variant="h6" gutterBottom>
        📋 Summary
      </Typography>
      <Typography variant="body1" sx={{ whiteSpace: "pre-wrap" }}>
        {summary}
      </Typography>
    </Box>
  );
}

export default SummaryCard;
