import { Fragment } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Person from "@mui/icons-material/Person";
import DashboardHeader from "pages-sections/user-dashboard/dashboard-header";

export default function ProfileEditLoading() {
  return (
    <Fragment>
      <DashboardHeader
        Icon={Person}
        buttonText="Back"
        title="Edit Profile"
        href="/dashboard/profile"
      />

      <Card className="p-2">
        <Grid container spacing={3}>
          <Grid size={12}>
            <Skeleton
              animation="wave"
              variant="circular"
              width={70}
              height={70}
            />
          </Grid>

          {[1, 2, 3, 4].map((item) => (
            <Grid size={{ md: 6, xs: 12 }} key={item}>
              <Skeleton
                animation="wave"
                variant="rounded"
                width="100%"
                height={40}
              />
            </Grid>
          ))}

          <Grid size={12}>
            <Skeleton
              animation="wave"
              variant="rounded"
              width="100%"
              height={90}
            />
          </Grid>

          <Grid size={12}>
            <Skeleton
              animation="wave"
              variant="rounded"
              width={100}
              height={40}
            />
          </Grid>
        </Grid>
      </Card>
    </Fragment>
  );
}
