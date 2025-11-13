"use client";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { FormProvider, TextField } from "components/form-hook";
import { useSeoForm } from "./use-seo-form";
import Setting from "models/Setting.model";

export default function SeoForm({ settings }: { settings: Setting | null }) {
  const { handleSubmitForm, isSubmitting, methods } = useSeoForm(settings);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        SEO Metadata Settings
      </Typography>

      <Stack my={2} spacing={2}>
        <TextField fullWidth size="medium" name="title" label="Site Title" />

        <TextField
          multiline
          rows={3}
          fullWidth
          size="medium"
          name="description"
          label="Site Description"
        />

        {/* <TextField fullWidth size="medium" name="keywords" label="Site Keywords" /> */}
        <TextField fullWidth size="medium" name="author" label="Site Author" />
      </Stack>

      <Button
        disableElevation
        color="info"
        type="submit"
        variant="contained"
        loading={isSubmitting}
      >
        Submit
      </Button>
    </FormProvider>
  );
}
