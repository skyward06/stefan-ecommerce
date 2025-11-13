"use client";

import { signOut } from "next-auth/react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

import { FormProvider, TextField } from "components/form-hook";
import useToast from "hooks/useToast";
import apiClient from "lib/api";

const validationSchema = z
  .object({
    currentPassword: z.string().nonempty("Current password is required"),
    newPassword: z.string().nonempty("New password is required"),
    confirmNewPassword: z.string().nonempty("Confirm new password is required")
  })
  .refine((data) => data.newPassword === data.confirmNewPassword, {
    path: ["confirmNewPassword"],
    message: "Passwords do not match"
  });

type FormValues = z.infer<typeof validationSchema>;

export function ChangePasswordForm() {
  const { successToast, errorToast } = useToast();

  const methods = useForm<FormValues>({
    resolver: zodResolver(validationSchema),
    defaultValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: ""
    }
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleFormSubmit = handleSubmit(async (values) => {
    try {
      await apiClient.patch("/users/password", values);

      successToast("Password updated successfully!");
      await signOut({ redirectTo: "/login" });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return (
    <FormProvider methods={methods} onSubmit={handleFormSubmit}>
      <Grid container spacing={3}>
        <Grid size={12}>
          <TextField
            fullWidth
            size="medium"
            type="password"
            name="currentPassword"
            label="Current Password"
            placeholder="********"
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            size="medium"
            type="password"
            name="newPassword"
            label="New Password"
            placeholder="********"
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            size="medium"
            type="password"
            name="confirmNewPassword"
            label="Confirm New Password"
            placeholder="********"
          />
        </Grid>

        <Grid size={12}>
          <Button color="info" type="submit" variant="contained" loading={isSubmitting}>
            Save Changes
          </Button>
        </Grid>
      </Grid>
    </FormProvider>
  );
}
