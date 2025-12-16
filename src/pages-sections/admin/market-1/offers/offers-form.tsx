"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { FormProvider, UploadField } from "components/form-hook";

import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";

import Setting, { Offers } from "models/Setting.model";

export default function OffersForm({ settings }: { settings: Setting }) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const values = parseJson<Offers>(settings?.value);

  const initialValues = {
    offer1: values?.offer1 || "",
    offer2: values?.offer2 || ""
  };

  const methods = useForm({ values: initialValues });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      const value = JSON.stringify(values);

      if (settings?.id) {
        await updateSettings(settings.id, { value });
      } else {
        await createSettings({ name: SETTINGS.offers, value });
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
      <Typography variant="h4">Offer Banners</Typography>

      <Stack spacing={1} mt={2} mb={3}>
        <Typography variant="body1">First offer</Typography>
        <UploadField name="offer1" />
      </Stack>

      <Stack spacing={1} mb={3}>
        <Typography variant="body1">Second offer</Typography>
        <UploadField name="offer2" />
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
