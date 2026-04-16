import { Container, Grid, Typography, Box, Button } from "@mui/material";

export default function LandingPage() {
  return (
    <Container sx={{ py: 8 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Royal Responsive Interface
      </Typography>

      <Typography
        align="center"
        color="text.secondary"
        sx={{ mb: 6 }}
      >
        Interactive Material UI layouts with premium theming
      </Typography>

      <Grid container spacing={4}>
        {[ "Adaptive Layout", "Modern Theming" ].map((title, i) => (
          <Grid item xs={12} md={6} key={i}>
            <Box
              sx={{
                p: 4,
                height: "100%",
                bgcolor: "background.paper",
                boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
                transition: "0.4s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 30px 80px rgba(0,0,0,0.8)",
                },
              }}
            >
              <Typography variant="h6" gutterBottom>
                {title}
              </Typography>
              <Typography color="text.secondary">
                Fully responsive sections that adapt across devices with
                professional UI depth and interaction.
              </Typography>
            </Box>
          </Grid>
        ))}
      </Grid>

      <Box textAlign="center" mt={6}>
        <Button size="large" variant="contained">
          Explore System
        </Button>
      </Box>
    </Container>
  );
}
