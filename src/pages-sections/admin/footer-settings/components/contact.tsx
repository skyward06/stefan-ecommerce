"use client";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { FormProvider, TextField } from "components/form-hook";
import useContact from "../hooks/use-contact";
import Setting from "models/Setting.model";

export default function Contact({ settings }: { settings: Setting }) {
  const { handleSubmitForm, isSubmitting, methods } = useContact(settings);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Typography variant="h4">Contact Us</Typography>

      <Stack spacing={2} mt={3} alignItems="flex-start">
        <TextField fullWidth label="Email" name="email" />
        <TextField fullWidth label="Phone" name="phone" />
        <TextField fullWidth label="Address" name="address" />

        <Button loading={isSubmitting} variant="contained" color="info" type="submit">
          Submit
        </Button>
      </Stack>
    </FormProvider>
  );
}
