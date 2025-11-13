"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

import { FormProvider, TextField } from "components/form-hook";
import useToast from "hooks/useToast";
import apiClient from "lib/api";

import { Navigation } from "../types";

const validationSchema = z.object({
  name: z.string().nonempty("Name is required"),
  url: z.string().optional()
});

interface NavigationFormProps {
  item?: Navigation;
  onSubmit: (name: string, url?: string) => void;
}

export default function NavigationForm({ item, onSubmit }: NavigationFormProps) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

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
    // try {
    //   if (item) {
    //     await apiClient.patch(`/navigations/${item.id}`, values);
    //     successToast("Navigation updated successfully");
    //   } else {
    //     await apiClient.post("/navigations", values);
    //     successToast("Navigation added successfully");
    //     reset();
    //   }

    //   router.refresh();
    // } catch (error) {
    //   const errorMessage =
    //     error instanceof Error ? error.message : "An unknown error occurred";
    //   errorToast(errorMessage);
    // }

    onSubmit(values.name, values.url);
    reset();
  });

  // const handleDelete = async () => {
  //   if (!item) return;

  //   const confirm = window.confirm("Are you sure you want to delete this navigation?");
  //   if (!confirm) return;

  //   try {
  //     await apiClient.delete(`/navigations/${item.id}`);
  //     successToast("Navigation deleted successfully");
  //     router.refresh();
  //   } catch (error) {
  //     const errorMessage =
  //       error instanceof Error ? error.message : "An unknown error occurred";
  //     errorToast(errorMessage);
  //   }
  // };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Stack alignItems="flex-start" spacing={2} p={2}>
        <TextField fullWidth size="small" name="name" label="Name" placeholder="Home" />
        <TextField fullWidth size="small" name="url" label="URL" placeholder="/" />

        <Stack direction="row" alignItems="center" spacing={1}>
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

          {/* {item && (
            <Button
              disableElevation
              color="error"
              type="button"
              variant="contained"
              size="small"
              onClick={handleDelete}
            >
              Delete
            </Button>
          )} */}
        </Stack>
      </Stack>
    </FormProvider>
  );
}
