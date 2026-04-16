import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ textAlign: "center", py: 3, bgcolor: "#111", color: "#aaa" }}>
      <Typography variant="body2">
        © 2026 Material UI Responsive Website
      </Typography>
    </Box>
  );
}
