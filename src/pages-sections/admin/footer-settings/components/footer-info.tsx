"use client";

import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { FormProvider, TextField, UploadField } from "components/form-hook";
import useFooterInfo from "../hooks/use-footer-info";
import Setting from "models/Setting.model";

export default function FooterInfo({ settings }: { settings: Setting }) {
  const { methods, handleSubmitForm, isSubmitting } = useFooterInfo(settings);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Typography variant="h4">Footer Info</Typography>

      <Stack spacing={3} mt={2} justifyItems="center" alignItems="flex-start">
        <Box width="100%">
          <UploadField name="logo" />
        </Box>

        <TextField
          rows={4}
          multiline
          fullWidth
          color="info"
          size="medium"
          name="description"
          label="Description"
        />

        <Button loading={isSubmitting} variant="contained" color="info" type="submit">
          Submit
        </Button>
      </Stack>
    </FormProvider>
  );
}
