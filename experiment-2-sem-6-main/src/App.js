import { useState } from "react";
import {
  ThemeProvider,
  Box,
  ToggleButton,
  ToggleButtonGroup,
  Stack,
} from "@mui/material";

import { houseThemes } from "./theme";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import AdminPanel from "./components/AdminPanel";

function App() {
  const [view, setView] = useState("landing");
  const [house, setHouse] = useState("gryffindor");

  return (
    <ThemeProvider theme={houseThemes[house]}>
      <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
        {/* Top Control Bar */}
        <Box sx={{ p: 2 }}>
          <Stack
            direction="row"
            spacing={4}
            justifyContent="space-between"
            alignItems="center"
            flexWrap="wrap"
          >
            {/* Page Switch */}
            <ToggleButtonGroup
              value={view}
              exclusive
              onChange={(e, v) => v && setView(v)}
              color="primary"
            >
              <ToggleButton value="landing">Landing</ToggleButton>
              <ToggleButton value="dashboard">Dashboard</ToggleButton>
              <ToggleButton value="admin">Admin</ToggleButton>
            </ToggleButtonGroup>

            {/* Theme Switch (ROYAL SLIDER) */}
            <ToggleButtonGroup
              value={house}
              exclusive
              onChange={(e, v) => v && setHouse(v)}
              color="secondary"
            >
              <ToggleButton value="gryffindor">Gryffindor</ToggleButton>
              <ToggleButton value="slytherin">Slytherin</ToggleButton>
              <ToggleButton value="ravenclaw">Ravenclaw</ToggleButton>
              <ToggleButton value="hufflepuff">Hufflepuff</ToggleButton>
            </ToggleButtonGroup>
          </Stack>
        </Box>

        {/* Views */}
        {view === "landing" && <LandingPage />}
        {view === "dashboard" && <Dashboard />}
        {view === "admin" && <AdminPanel />}
      </Box>
    </ThemeProvider>
  );
}

export default App;
