"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { FormProvider, TextField, Checkbox } from "components/form-hook";

import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";
import Setting from "models/Setting.model";

const validationSchema = z.object({
  helpline: z.string().optional(),
  badgeText: z.string().optional(),
  showBadge: z.boolean().optional(),
  linkText: z.string().optional(),
  linkUrl: z.string().optional()
});

type FormValues = z.infer<typeof validationSchema>;

export function TopbarSettingsForm({ settings }: { settings: Setting | null }) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const values = parseJson<FormValues>(settings?.value);

  const initialValues = {
    helpline: values?.helpline || "",
    badgeText: values?.badgeText || "",
    showBadge: values?.showBadge || true,
    linkText: values?.linkText || "",
    linkUrl: values?.linkUrl || ""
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
        await createSettings({ name: SETTINGS.topbar, value });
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
      <Typography variant="h4">Topbar Settings</Typography>

      <Stack alignItems="flex-start" spacing={3} my={4}>
        <TextField fullWidth size="medium" name="helpline" label="Helpline" />

        <TextField fullWidth size="medium" name="badgeText" label="Badge Text" />

        <TextField fullWidth size="medium" name="linkText" label="Link Text" />

        <TextField fullWidth size="medium" name="linkUrl" label="Link URL" />

        <Checkbox name="showBadge" label="Enable Badge" />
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
