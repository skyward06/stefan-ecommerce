import type { PropsWithChildren } from "react";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";
import Navigation from "./navigation";

export default function UserDashboardLayout({ children }: PropsWithChildren) {
  return (
    <Container className="mt-2 mb-2">
      <Grid container spacing={3}>
        <Grid size={{ lg: 3, xs: 12 }} display={{ xs: "none", md: "block" }}>
          <Navigation />
        </Grid>

        <Grid size={{ lg: 9, xs: 12 }}>{children}</Grid>
      </Grid>
    </Container>
  );
}
