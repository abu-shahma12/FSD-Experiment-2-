import {
  AppBar, Toolbar, Typography,
  Grid, Card, CardContent, Button, Box
} from "@mui/material";

export default function Dashboard() {
  return (
    <Box sx={{ p: 3 }}>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6">Interactive Dashboard</Typography>
        </Toolbar>
      </AppBar>

      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Users</Typography>
              <Typography>Manage users & roles</Typography>
              <Button sx={{ mt: 1 }} variant="contained">
                View
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Analytics</Typography>
              <Typography>View system stats</Typography>
              <Button sx={{ mt: 1 }} variant="contained">
                Open
              </Button>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card>
            <CardContent>
              <Typography variant="h6">Settings</Typography>
              <Typography>System preferences</Typography>
              <Button sx={{ mt: 1 }} variant="contained">
                Configure
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
}
