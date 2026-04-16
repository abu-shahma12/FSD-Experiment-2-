import { Grid, Card, CardContent, Typography, Container } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import PhoneIphoneIcon from "@mui/icons-material/PhoneIphone";

const features = [
  {
    icon: <DashboardIcon fontSize="large" color="primary" />,
    title: "Dashboard Layout",
    desc: "Responsive grids and cards that adapt beautifully.",
  },
  {
    icon: <DarkModeIcon fontSize="large" color="primary" />,
    title: "Dark Mode",
    desc: "Theme switching using MUI ThemeProvider.",
  },
  {
    icon: <PhoneIphoneIcon fontSize="large" color="primary" />,
    title: "Mobile Friendly",
    desc: "Optimized for all screen sizes.",
  },
];

export default function Features() {
  return (
    <Container sx={{ py: 8 }}>
      <Grid container spacing={4}>
        {features.map((f, i) => (
          <Grid item xs={12} md={4} key={i}>
            <Card
              sx={{
                textAlign: "center",
                boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                transition: "0.3s",
                "&:hover": { transform: "translateY(-8px)" },
              }}
            >
              <CardContent>
                {f.icon}
                <Typography variant="h6" sx={{ mt: 2 }}>
                  {f.title}
                </Typography>
                <Typography color="text.secondary">
                  {f.desc}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
