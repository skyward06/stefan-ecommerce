"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { FlexBetween } from "components/flex-box";
import { FormProvider, TextField, UploadField } from "components/form-hook";

import { SETTINGS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";

import Setting from "models/Setting.model";

const validationSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().optional(),
      link: z.string().nonempty("Link is required"),
      title: z.string().nonempty("Title is required"),
      image: z.string().nonempty("Image is required"),
      description: z.string().nonempty("Description is required")
    })
  )
});

type FromValues = z.infer<typeof validationSchema>;

export default function HeroForm({ settings }: { settings: Setting }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues: FromValues = {
    items: settings?.value ? JSON.parse(settings.value) : []
  };

  const methods = useForm<FromValues>({
    values: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    control,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const { fields, append, remove } = useFieldArray({ control, name: "items" });

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      const value = JSON.stringify(values.items);

      if (settings?.id) {
        await updateSettings(settings.id, { value });
      } else {
        await createSettings({ name: SETTINGS.hero, value });
      }

      successToast("Setting updated successfully");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  const handleAddNewItem = useCallback(() => {
    append({
      link: "",
      title: "",
      image: "",
      description: "",
      id: Date.now().toString()
    });
  }, [append]);

  const handleDuplicateItem = useCallback(
    (index: number) => {
      const item = fields[index];
      append({ ...item, id: Date.now().toString() });
    },
    [append, fields]
  );

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <FlexBetween mb={2}>
        <Typography variant="h4">Hero Carousel Items</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          onClick={handleAddNewItem}
        >
          Add Item
        </Button>
      </FlexBetween>

      <Grid container mb={3} spacing={2}>
        {fields.map((item, index) => (
          <Grid size={12} container spacing={2} key={item.id}>
            <Grid size={12}>
              <Typography variant="h5">Item {index + 1}</Typography>
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Title"
                color="info"
                name={`items.${index}.title`}
              />
            </Grid>

            <Grid size={6}>
              <TextField
                fullWidth
                label="Link"
                color="info"
                name={`items.${index}.link`}
              />
            </Grid>

            <Grid size={12}>
              <TextField
                multiline
                rows={3}
                fullWidth
                color="info"
                label="Description"
                name={`items.${index}.description`}
              />
            </Grid>

            <Grid size={12}>
              <UploadField name={`items.${index}.image`} />
            </Grid>

            <Grid size={2}>
              <Stack direction="row" spacing={1}>
                <Button
                  disableElevation
                  color="error"
                  variant="contained"
                  onClick={() => remove(index)}
                >
                  Delete
                </Button>

                <Button
                  disableElevation
                  color="warning"
                  variant="contained"
                  onClick={() => handleDuplicateItem(index)}
                >
                  Duplicate
                </Button>
              </Stack>
            </Grid>

            <Grid size={12}>
              <Divider sx={{ my: 3 }} />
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
