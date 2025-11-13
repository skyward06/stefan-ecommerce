import { Fragment } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Place from "@mui/icons-material/Place";
import DashboardHeader from "pages-sections/user-dashboard/dashboard-header";

export default function AddressDetailsLoading() {
  return (
    <Fragment>
      <DashboardHeader
        Icon={Place}
        buttonText="Back"
        title="Edit Address"
        href="/dashboard/address"
      />

      <Card className="p-2">
        <Grid container spacing={3}>
          {[1, 2].map((item) => (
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

          {[1, 2].map((item) => (
            <Grid size={{ md: 6, xs: 12 }} key={item}>
              <Skeleton
                animation="wave"
                variant="rounded"
                width="100%"
                height={40}
              />
            </Grid>
          ))}

          <Grid size={{ md: 6, xs: 12 }}>
            <Skeleton
              animation="wave"
              variant="rounded"
              width="100%"
              height={40}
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
