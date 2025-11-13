import { Fragment } from "react";
import Card from "@mui/material/Card";
import Place from "@mui/icons-material/Place";

import { AddressForm } from "../address-form";
import DashboardHeader from "../../dashboard-header";

import Address from "models/Address.model";
import { getAllCountry } from "services/shipping";

export async function AddressDetailsPageView({ address }: { address: Address }) {
  const countries = await getAllCountry();

  return (
    <Fragment>
      <DashboardHeader
        Icon={Place}
        buttonText="Back"
        title="Edit Address"
        href="/dashboard/address"
      />

      <Card className="p-2">
        <AddressForm address={address} countries={countries} />
      </Card>
    </Fragment>
  );
}
