"use client";

import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Delete from "@mui/icons-material/Delete";
import { FormProvider, TextField } from "components/form-hook";
import FlexBetween from "components/flex-box/flex-between";
import useCustomerCare from "../hooks/use-customer-care";
import Setting from "models/Setting.model";

export default function CustomerCare({ settings }: { settings: Setting }) {
  const { append, remove, fields, isSubmitting, methods, handleSubmitForm } =
    useCustomerCare(settings);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <FlexBetween mb={2}>
        <Typography variant="h4">Customer Care</Typography>

        <Button
          color="info"
          variant="contained"
          onClick={() => {
            append({
              id: Date.now().toString(),
              name: "",
              link: ""
            });
          }}
        >
          Add Item
        </Button>
      </FlexBetween>

      <Grid container mb={3} spacing={2}>
        {fields.map((item, index) => (
          <Grid size={12} container spacing={2} key={item.id}>
            <Grid size={5}>
              <TextField
                fullWidth
                label="Name"
                color="info"
                name={`links.${index}.name`}
              />
            </Grid>

            <Grid size={5}>
              <TextField
                fullWidth
                label="Link"
                color="info"
                name={`links.${index}.link`}
              />
            </Grid>

            <Grid size={2}>
              <IconButton onClick={() => remove(index)}>
                <Delete />
              </IconButton>
            </Grid>
          </Grid>
        ))}
      </Grid>

      <Button loading={isSubmitting} variant="contained" color="info" type="submit">
        Submit
      </Button>
    </FormProvider>
  );
}
