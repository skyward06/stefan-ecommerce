import { Fragment } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Person from "@mui/icons-material/Person";
import DashboardHeader from "pages-sections/user-dashboard/dashboard-header";

const SKELETON_ARRAY = [1, 2, 3, 4];

const styles = {
  card1: {
    gap: "1rem",
    height: "100%",
    display: "flex",
    alignItems: "center",
    padding: "1rem 1.5rem"
  },
  card2: {
    height: "100%",
    display: "flex",
    alignItems: "center",
    flexDirection: "column",
    padding: "1rem 1.25rem"
  },
  card3: {
    gap: "1.5rem",
    marginTop: "1.5rem",
    padding: "0.75rem 1.5rem",
    display: "flex",
    alignItems: { sm: "center", xs: "start" },
    flexDirection: { sm: "row", xs: "column" },
    justifyContent: { sm: "space-between", xs: "flex-start" }
  }
};

export default function ProfileLoading() {
  return (
    <Fragment>
      <DashboardHeader
        Icon={Person}
        title="My Profile"
        buttonText="Edit Profile"
        href="/dashboard/profile/edit"
      />

      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <Card sx={styles.card1}>
            <Skeleton animation="wave" variant="circular" width={70} height={70} />
            <Skeleton animation="wave" variant="text" width={120} height={60} />
          </Card>
        </Grid>

        <Grid container spacing={3} size={{ md: 6, xs: 12 }}>
          {SKELETON_ARRAY.map((item) => (
            <Grid size={{ lg: 3, xs: 6 }} key={item}>
              <Card sx={styles.card2}>
                <Skeleton animation="wave" variant="text" width="100%" />
                <Skeleton animation="wave" variant="text" width="100%" />
                <Skeleton animation="wave" variant="text" width="100%" />
              </Card>
            </Grid>
          ))}
        </Grid>
      </Grid>

      <Card sx={styles.card3}>
        <Skeleton animation="wave" variant="text" width="100%" height={60} />
        <Skeleton animation="wave" variant="text" width="100%" height={60} />
        <Skeleton animation="wave" variant="text" width="100%" height={60} />
        <Skeleton animation="wave" variant="text" width="100%" height={60} />
        <Skeleton animation="wave" variant="text" width="100%" height={60} />
      </Card>
    </Fragment>
  );
}
