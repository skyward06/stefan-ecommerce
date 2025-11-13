"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

import { FormProvider, TextField } from "components/form-hook";

const validationSchema = z.object({
  name: z.string().nonempty("Name is required"),
  url: z.string().optional()
});

interface NavigationFormProps {
  item?: { name: string; url?: string };
  onSubmit: (name: string, url?: string) => void;
}

export function NavigationForm({ item, onSubmit }: NavigationFormProps) {
  const initialValues = {
    name: item?.name || "",
    url: item?.url || ""
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    if (item) {
      onSubmit(values.name, values.url);
    } else {
      onSubmit(values.name, values.url);
      reset();
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Stack alignItems="flex-start" spacing={2} p={2}>
        <TextField fullWidth size="small" name="name" label="Name" placeholder="Home" />
        <TextField fullWidth size="small" name="url" label="URL" placeholder="/" />

        <Button
          disableElevation
          color="primary"
          type="submit"
          size="small"
          variant="contained"
          disabled={isSubmitting}
        >
          Save
        </Button>
      </Stack>
    </FormProvider>
  );
}
