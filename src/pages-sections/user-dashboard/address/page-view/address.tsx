import { Fragment } from "react";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import Place from "@mui/icons-material/Place";

import { AddressListItem } from "../address-item";
import DashboardHeader from "../../dashboard-header";
import Address from "models/Address.model";

export function AddressPageView({ addresses }: { addresses: Address[] }) {
  return (
    <Fragment>
      <DashboardHeader
        Icon={Place}
        title="My Addresses"
        buttonText="Add Address"
        href="/dashboard/address/create"
      />

      {addresses.length === 0 ? (
        <Card sx={{ textAlign: "center", p: 6 }}>
          <Place color="primary" sx={{ fontSize: 64, mb: 2 }} />
          <Typography color="primary" variant="h4" mb={1}>
            No Addresses Found
          </Typography>

          <Typography color="grey.600">
            You have not added any addresses yet. Add a new address to get started.
          </Typography>
        </Card>
      ) : (
        addresses.map((item) => <AddressListItem key={item.id} address={item} />)
      )}
    </Fragment>
  );
}
