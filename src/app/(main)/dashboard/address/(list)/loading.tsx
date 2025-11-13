import { Fragment } from "react";
import Skeleton from "@mui/material/Skeleton";
import Place from "@mui/icons-material/Place";
import { TableRow } from "pages-sections/user-dashboard/table-row";
import DashboardHeader from "pages-sections/user-dashboard/dashboard-header";

export default function AddressListLoading() {
  return (
    <Fragment>
      <DashboardHeader Icon={Place} title="My Addresses" />

      {Array.from({ length: 5 }).map((_, index) => {
        return (
          <TableRow key={index} sx={{ gridTemplateColumns: "1fr 3fr 1fr 1fr" }}>
            <Skeleton animation="wave" variant="text" />
            <Skeleton animation="wave" variant="text" />
            <Skeleton animation="wave" variant="text" />
            <Skeleton animation="wave" variant="text" />
          </TableRow>
        );
      })}
    </Fragment>
  );
}
