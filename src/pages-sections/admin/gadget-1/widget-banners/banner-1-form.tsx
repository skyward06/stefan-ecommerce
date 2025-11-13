"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { FormProvider, TextField, UploadField } from "components/form-hook";

import { parseJson } from "lib/helpers";
import { BANNER_KEYS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";
import Setting, { BannerSetting } from "models/Setting.model";

const validationSchema = z.object({
  offer: z.string().nonempty("Offer is required!"),
  title: z.string().nonempty("Title is required!"),
  description: z.string().nonempty("Description is required!"),
  image: z.string().nonempty("Image is required!"),
  link: z.string().url("Invalid URL").nonempty("Link is required!"),
  linkText: z.string().nonempty("Link Text is required!")
});

export default function BannerOneForm({ settings }: { settings?: Setting | null }) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const values = parseJson<BannerSetting>(settings?.value);

  const methods = useForm({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      link: values?.link || "",
      image: values?.image || "",
      title: values?.title || "",
      offer: values?.offer || "",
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
        await createSettings({ name: BANNER_KEYS.widgetBanner1, value });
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
    <Card className="p-1">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Typography variant="h4">Banner 1</Typography>

        <Grid container spacing={3}>
          <Grid size={12}>
            <Typography
              variant="body2"
              color="text.secondary"
              fontSize={12}
              sx={{ mb: 2 }}
            >
              The image should be 1400x500px
            </Typography>

            <UploadField name="image" />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              size="medium"
              name="offer"
              label="Offer"
              placeholder="Save 60% Off"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              size="medium"
              name="title"
              label="Title"
              placeholder="Super Friendly Support"
            />
          </Grid>

          <Grid size={12}>
            <TextField
              fullWidth
              size="medium"
              name="description"
              label="Description"
              placeholder="We are here to help you"
            />
          </Grid>

          <Grid size={{ md: 5, xs: 12 }}>
            <TextField
              fullWidth
              size="medium"
              name="linkText"
              label="Link Text"
              placeholder="Discover"
            />
          </Grid>

          <Grid size={{ md: 7, xs: 12 }}>
            <TextField
              fullWidth
              size="medium"
              name="link"
              label="Redirect URL"
              placeholder="https://template.getbazaar.io"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <Button
              disableElevation
              color="info"
              type="submit"
              variant="contained"
              loading={isSubmitting}
            >
              Submit
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
