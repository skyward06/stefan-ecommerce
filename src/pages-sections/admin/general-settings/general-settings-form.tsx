"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { FormProvider, TextField, UploadField } from "components/form-hook";

import { SETTINGS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";
import { GeneralSetting } from "models/Setting.model";

const validationSchema = z.object({
  favicon: z.string().optional(),
  logo: z.string().optional(),
  siteName: z.string().optional(),
  homepageTitle: z.string().optional(),
  homepageDescription: z.string().optional(),
  homepageKeywords: z.string().optional(),
  openGraphImage: z.string().optional()
});

type FormValues = z.infer<typeof validationSchema>;

export function GeneralSettingsForm({ settings }: { settings: GeneralSetting }) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const initialValues = {
    logo: settings?.logo || "",
    favicon: settings?.favicon || "",
    siteName: settings?.siteName || "",
    homepageTitle: settings?.homepageTitle || "",
    openGraphImage: settings?.openGraphImage || "",
    homepageKeywords: settings?.homepageKeywords || "",
    homepageDescription: settings?.homepageDescription || ""
  };

  const methods = useForm<FormValues>({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    const value = JSON.stringify(values);

    try {
      if (settings?.id) {
        await updateSettings(settings.id, { value });
      } else {
        await createSettings({ name: SETTINGS.general, value });
      }

      successToast("Setting updated successfully");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Typography variant="h4">General Site Settings</Typography>

      <Stack spacing={2} my={2}>
        <Typography variant="h6">Favicon</Typography>
        <UploadField name="favicon" />
      </Stack>

      <Stack spacing={2} mb={2}>
        <Typography variant="h6">Logo</Typography>
        <UploadField name="logo" />
      </Stack>

      <Stack spacing={2} mb={4}>
        <Typography variant="h6">Open Graph Image</Typography>
        <UploadField name="openGraphImage" />
      </Stack>

      <Stack mb={4} spacing={2}>
        <TextField fullWidth size="medium" name="siteName" label="Site Name" />

        <TextField
          fullWidth
          size="medium"
          name="homepageTitle"
          label="Homepage SEO Title"
        />

        <TextField
          rows={2}
          multiline
          fullWidth
          size="medium"
          name="homepageDescription"
          label="Homepage SEO Description"
        />

        <TextField
          fullWidth
          size="medium"
          name="homepageKeywords"
          label="Homepage SEO Keywords"
        />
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
