"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { FormProvider, TextField } from "components/form-hook";
import { useManufacturerForm } from "./hooks/use-manufacturer-form";
import Manufacturer from "models/Manufacturer.model";

interface Props {
  manufacturer?: Manufacturer;
}

export default function ManufacturerForm({ manufacturer }: Props) {
  const { handleSubmitForm, isSubmitting, methods } = useManufacturerForm({
    manufacturer
  });

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              name="name"
              label="Name"
              color="info"
              size="medium"
              placeholder="Name"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              type="email"
              name="email"
              label="Email"
              color="info"
              size="medium"
              placeholder="Email"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              name="phone"
              label="Phone"
              placeholder="Phone"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              name="country"
              label="Country"
              placeholder="Country"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              name="website"
              label="Website URL"
              placeholder="Website URL"
            />
          </Grid>

          <Grid size={12}>
            <Button loading={isSubmitting} variant="contained" color="info" type="submit">
              Save manufacturer
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
