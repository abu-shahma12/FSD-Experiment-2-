import { Box, Typography, Button, Container } from "@mui/material";

export default function Hero() {
  return (
    <Box
      sx={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center",
        background: "linear-gradient(135deg, #4f46e5, #6366f1)",
        color: "white",
      }}
    >
      <Container>
        <Typography variant="h3" gutterBottom>
          Build Beautiful Responsive UI
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9, mb: 3 }}>
          Material UI powered modern interfaces with clean UX
        </Typography>
        <Button size="large" variant="contained" color="secondary">
          Get Started
        </Button>
      </Container>
    </Box>
  );
}
