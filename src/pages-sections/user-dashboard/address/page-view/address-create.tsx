import { Fragment } from "react";
import Card from "@mui/material/Card";
import Place from "@mui/icons-material/Place";

import { AddressForm } from "../address-form";
import DashboardHeader from "../../dashboard-header";
import { getAllCountry } from "services/shipping";

export async function CreateAddressPageView() {
  const countries = await getAllCountry();

  return (
    <Fragment>
      <DashboardHeader
        Icon={Place}
        buttonText="Back"
        title="Add Address"
        href="/dashboard/address"
      />

      <Card className="p-2">
        <AddressForm countries={countries} />
      </Card>
    </Fragment>
  );
}
