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

import { BANNER_KEYS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";
import Setting, { BannerSetting } from "models/Setting.model";
import { parseJson } from "lib/helpers";

const validationSchema = z.object({
  title: z.string().nonempty("Title is required!"),
  description: z.string().nonempty("Description is required!"),
  image: z.string().nonempty("Image is required!"),
  link: z.string().nonempty("Link is required!"),
  linkText: z.string().nonempty("Link Text is required!")
});

interface BannerFormProps {
  settings?: Setting | null;
}

export default function BannerForm({ settings }: BannerFormProps) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const values = parseJson<BannerSetting>(settings?.value);

  const methods = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      link: values?.link || "",
      image: values?.image || "",
      title: values?.title || "",
      description: values?.description || "",
      linkText: values?.linkText || ""
    }
  });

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
        await createSettings({ name: BANNER_KEYS.bottomBanner, value });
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
      <Typography variant="h4">Bottom Banner</Typography>

      <Typography variant="body2" color="text.secondary" fontSize={12} sx={{ mb: 2 }}>
        The image should be 1240x330px
      </Typography>

      <UploadField name="image" />

      <Stack spacing={3} mt={3} alignItems="start">
        <TextField
          fullWidth
          size="medium"
          name="title"
          label="Title"
          placeholder="Title"
        />

        <TextField
          fullWidth
          size="medium"
          name="description"
          label="Description"
          placeholder="Description"
        />

        <TextField
          fullWidth
          size="medium"
          name="linkText"
          label="Link Text"
          placeholder="Discover"
        />

        <TextField
          fullWidth
          size="medium"
          name="link"
          label="Redirect URL"
          placeholder="https://template.getbazaar.io"
        />

        <Button
          disableElevation
          color="info"
          type="submit"
          variant="contained"
          loading={isSubmitting}
        >
          Submit
        </Button>
      </Stack>
    </FormProvider>
  );
}
