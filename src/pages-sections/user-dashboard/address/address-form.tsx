"use client";

import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

import { CityField } from "./city-field";
import { StateField } from "./state-field";
import { useAddressForm } from "./hooks/use-address-form";
import { AutocompleteBox, FormProvider, TextField } from "components/form-hook";

import Address from "models/Address.model";
import { IdName } from "models/Shipping.model";

interface Props {
  address?: Address;
  countries: IdName[];
  onClose?: () => void;
}

export function AddressForm({ address, countries, onClose }: Props) {
  const { methods, isSubmitting, handleFormSubmit } = useAddressForm({
    address,
    onClose
  });

  return (
    <FormProvider methods={methods} onSubmit={handleFormSubmit}>
      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <TextField fullWidth size="medium" name="name" label="Enter Your Name" />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField fullWidth size="medium" name="phone" label="Enter Your Phone" />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            multiline
            rows={3}
            size="medium"
            name="addressLine"
            label="Address"
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <AutocompleteBox
            options={countries}
            name="countryId"
            label="Country"
            aria-label="Country"
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <StateField />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <CityField />
        </Grid>

        <Grid size={12}>
          <Button
            type="submit"
            color="primary"
            variant="contained"
            aria-label="Save Address"
            loading={isSubmitting}
          >
            Save
          </Button>
        </Grid>
      </Grid>
    </FormProvider>
  );
}
