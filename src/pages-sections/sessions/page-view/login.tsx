"use client";

import Button from "@mui/material/Button";
import { AuthLabel, EyeToggleButton } from "components/auth";
import { TextField, FormProvider } from "components/form-hook";
import usePasswordVisible from "hooks/use-password-visible";
import useLogin from "../hooks/use-login";

export function LoginPageView() {
  const { methods, isSubmitting, handleSubmitForm } = useLogin();
  const { visiblePassword, togglePasswordVisible } = usePasswordVisible();

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <div className="mb-1">
        <AuthLabel>Email or Phone Number</AuthLabel>
        <TextField
          fullWidth
          name="email"
          size="small"
          type="email"
          placeholder="exmple@mail.com"
        />
      </div>

      <div className="mb-2">
        <AuthLabel>Password</AuthLabel>
        <TextField
          fullWidth
          size="small"
          name="password"
          autoComplete="on"
          placeholder="*********"
          type={visiblePassword ? "text" : "password"}
          slotProps={{
            input: {
              endAdornment: (
                <EyeToggleButton show={visiblePassword} click={togglePasswordVisible} />
              )
            }
          }}
        />
      </div>

      <Button
        fullWidth
        size="large"
        type="submit"
        color="primary"
        variant="contained"
        loading={isSubmitting}
      >
        Login
      </Button>
    </FormProvider>
  );
}
