"use client";

import { Fragment } from "react";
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
import { forgotPassword } from "services/auth";

const validationSchema = z.object({
  email: z.string().email("invalid email").nonempty("Email is required")
});

export function ForgotPasswordPageView() {
  const { successToast, errorToast } = useToast();

  const methods = useForm({
    defaultValues: { email: "" },
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      await forgotPassword(values.email);
      successToast("Password reset link sent to email");
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Failed to send password reset link";
      errorToast(errorMessage);
    }
  });

  return (
    <Fragment>
      <Typography variant="h3" sx={{ mb: 3, textAlign: "center" }}>
        Enter your email to reset your password
      </Typography>

      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Stack spacing={2}>
          <TextField fullWidth name="email" type="email" label="Email" />

          <Button
            fullWidth
            type="submit"
            color="primary"
            variant="contained"
            loading={isSubmitting}
          >
            Send Reset Link
          </Button>
        </Stack>
      </FormProvider>

      <FlexRowCenter mt={3} justifyContent="center" gap={1}>
        Don&apos;t have an account?
        <BoxLink title="Register" href="/register" />
      </FlexRowCenter>
    </Fragment>
  );
}
