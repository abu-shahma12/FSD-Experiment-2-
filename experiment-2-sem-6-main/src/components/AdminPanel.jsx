import {
  ThemeProvider, createTheme,
  AppBar, Toolbar, Typography,
  Button, Grid, Card, CardContent
} from "@mui/material";
import { useState } from "react";

function AdminPanel() {
  const [mode, setMode] = useState("light");

  const theme = createTheme({
    palette: { mode },
    components: {
      MuiButton: {
        styleOverrides: {
          root: { borderRadius: 20 }
        }
      },
      MuiCard: {
        styleOverrides: {
          root: { padding: 16 }
        }
      },
      MuiAppBar: {
        styleOverrides: {
          root: { boxShadow: "none" }
        }
      }
    }
  });

  return (
    <ThemeProvider theme={theme}>
      <AppBar position="static">
        <Toolbar>
          <Typography sx={{ flexGrow: 1 }}>
            Admin Panel
          </Typography>
          <Button color="inherit" onClick={() =>
            setMode(mode === "light" ? "dark" : "light")
          }>
            Toggle Theme
          </Button>
        </Toolbar>
      </AppBar>

      <Grid container spacing={2} sx={{ p: 3 }}>
        <Grid item xs={12} md={4}>
          <Card><CardContent>Panel 1</CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card><CardContent>Panel 2</CardContent></Card>
        </Grid>
        <Grid item xs={12} md={4}>
          <Card><CardContent>Panel 3</CardContent></Card>
        </Grid>
      </Grid>
    </ThemeProvider>
  );
}

export default AdminPanel;
