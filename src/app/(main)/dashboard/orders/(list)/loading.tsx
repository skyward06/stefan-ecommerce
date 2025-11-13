import { Fragment } from "react";
import Skeleton from "@mui/material/Skeleton";
import ShoppingBag from "@mui/icons-material/ShoppingBag";

import { TableRow } from "pages-sections/user-dashboard/table-row";
import DashboardHeader from "pages-sections/user-dashboard/dashboard-header";

export default function OrderListLoading() {
  return (
    <Fragment>
      <DashboardHeader Icon={ShoppingBag} title="My Orders" />

      {Array.from({ length: 5 }).map((_, index) => {
        return (
          <TableRow key={index} sx={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr" }}>
            <Skeleton animation="wave" variant="text" sx={{ fontSize: 16 }} />
            <Skeleton animation="wave" variant="text" height={40} />
            <Skeleton animation="wave" variant="text" />
            <Skeleton animation="wave" variant="text" />
            <Skeleton animation="wave" variant="text" height={40} />
            <Skeleton animation="wave" variant="text" />
          </TableRow>
        );
      })}
    </Fragment>
  );
}
