import { Fragment } from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";
import ShoppingBag from "@mui/icons-material/ShoppingBag";
import { FlexBetween, FlexBox } from "components/flex-box";
import DashboardHeader from "pages-sections/user-dashboard/dashboard-header";

export default function OrderDetailsLoading() {
  return (
    <Fragment>
      <DashboardHeader
        buttonText="Back"
        Icon={ShoppingBag}
        title="Order Details"
        href="/dashboard/orders"
      />

      <Card className="p-2 mb-2">
        <Stack position="relative" justifyContent="space-between" direction="row" spacing={3}>
          <Skeleton animation="wave" variant="circular" width={85} height={85} />
          <Skeleton animation="wave" variant="circular" width={85} height={85} />
          <Skeleton animation="wave" variant="circular" width={85} height={85} />
        </Stack>
      </Card>

      <Card>
        <FlexBetween px={3} py={2} gap={12} bgcolor="grey.200">
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
        </FlexBetween>

        {[1, 2, 3].map((x) => (
          <FlexBetween p={2} gap={12} key={x}>
            <FlexBox gap={2.5} alignItems="center">
              <Skeleton animation="wave" variant="rounded" width={50} height={50} />

              <Box width={200}>
                <Skeleton animation="wave" variant="text" width="100%" />
                <Skeleton animation="wave" variant="text" width="100%" />
              </Box>
            </FlexBox>

            <Skeleton animation="wave" variant="text" width="100%" />

            <Skeleton animation="wave" variant="text" width="100%" />
          </FlexBetween>
        ))}
      </Card>

      <Stack direction="row" mt={3} spacing={3}>
        <Card className="p-2" sx={{ width: "100%" }}>
          <Stack mb={2}>
            <Skeleton animation="wave" variant="text" width="40%" />
            <Skeleton animation="wave" variant="text" width="50%" />
          </Stack>

          <Skeleton animation="wave" variant="text" width="40%" />
          <Skeleton animation="wave" variant="text" width="60%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="30%" />
        </Card>

        <Card className="p-2" sx={{ width: "100%" }}>
          <Stack mb={2}>
            <Skeleton animation="wave" variant="text" width="40%" />
            <Skeleton animation="wave" variant="text" width="100%" />
          </Stack>

          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="50%" />
        </Card>
      </Stack>
    </Fragment>
  );
}
