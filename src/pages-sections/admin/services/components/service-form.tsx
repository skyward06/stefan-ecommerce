"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

import { FormProvider, TextField, UploadField } from "components/form-hook";
import { useServiceForm } from "../hooks/use-service-form";
import Service from "models/Service.model";

export default function ServiceForm({ service }: { service?: Service }) {
  const { handleSubmitForm, isSubmitting, methods } = useServiceForm({ service });

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          <Grid size={12}>
            <TextField
              fullWidth
              name="title"
              label="Title"
              size="medium"
              placeholder="Title"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              size="medium"
              name="description"
              label="Description"
              placeholder="Enter description"
            />
          </Grid>

          <Grid size={12}>
            <UploadField name="icon" />
          </Grid>

          <Grid size={12}>
            <Button color="info" type="submit" variant="contained" loading={isSubmitting}>
              Save Service
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
