"use client";

import { Fragment } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import { BoxLink } from "components/auth";
import { FlexRowCenter } from "components/flex-box";
import { TextField, FormProvider } from "components/form-hook";
import { resetPassword } from "services/auth";

const initialValues = {
  password: "",
  confirmPassword: ""
};

const validationSchema = z
  .object({
    password: z
      .string()
      .min(6, "Password must be at least 6 characters long")
      .nonempty("Password is required"),
    confirmPassword: z
      .string()
      .min(6, "Password must be at least 6 characters long")
      .nonempty("Confirm Password is required")
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Password and Confirm Password do not match"
  });

export function ResetPasswordPageView({ token }: { token: string }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      await resetPassword(token, values.password);
      successToast("Password reset successfully");
      router.replace("/login");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to reset password";
      errorToast(errorMessage);
    }
  });

  return (
    <Fragment>
      <Typography variant="h3" sx={{ mb: 3, textAlign: "center" }}>
        Reset your password
      </Typography>

      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Stack spacing={2}>
          <TextField fullWidth name="password" type="password" label="New Password" />

          <TextField
            fullWidth
            name="confirmPassword"
            type="password"
            label="Confirm New Password"
          />

          <Button
            fullWidth
            type="submit"
            color="primary"
            variant="contained"
            loading={isSubmitting}
          >
            Reset Password
          </Button>
        </Stack>
      </FormProvider>

      <FlexRowCenter mt={3} justifyContent="center" gap={1}>
        Already have an account?
        <BoxLink title="Login" href="/login" />
      </FlexRowCenter>
    </Fragment>
  );
}
