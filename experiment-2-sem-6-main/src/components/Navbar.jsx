import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";

export default function Navbar() {
  return (
    <AppBar elevation={0} sx={{ background: "transparent", py: 1 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, color: "#111" }}>
          MUI-UI
        </Typography>
        <Box>
          <Button color="primary">Login</Button>
          <Button variant="contained" sx={{ ml: 1 }}>
            Sign Up
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
