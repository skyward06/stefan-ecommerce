"use client";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import { AuthLabel, EyeToggleButton } from "components/auth";
import { TextField, FormProvider } from "components/form-hook";
import usePasswordVisible from "hooks/use-password-visible";

import useRegister from "../hooks/use-register";

export function RegisterPageView() {
  const { handleSubmitForm, isSubmitting, methods } = useRegister();
  const { visiblePassword, togglePasswordVisible } = usePasswordVisible();

  const INPUT_PROPS = {
    endAdornment: <EyeToggleButton show={visiblePassword} click={togglePasswordVisible} />
  };

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Stack direction="row" spacing={2} mb={2}>
        <div>
          <AuthLabel>First Name</AuthLabel>
          <TextField fullWidth name="firstName" size="small" placeholder="Ralph" />
        </div>

        <div>
          <AuthLabel>Last Name</AuthLabel>
          <TextField fullWidth name="lastName" size="small" placeholder="Awards" />
        </div>
      </Stack>

      <div className="mb-1">
        <AuthLabel>Email</AuthLabel>
        <TextField
          fullWidth
          name="email"
          size="small"
          type="email"
          placeholder="exmple@mail.com"
        />
      </div>

      <div className="mb-1">
        <AuthLabel>Password</AuthLabel>
        <TextField
          fullWidth
          size="small"
          name="password"
          placeholder="*********"
          type={visiblePassword ? "text" : "password"}
          slotProps={{ input: INPUT_PROPS }}
        />
      </div>

      <div className="mb-1">
        <AuthLabel>Retype Password</AuthLabel>
        <TextField
          fullWidth
          size="small"
          name="re_password"
          placeholder="*********"
          type={visiblePassword ? "text" : "password"}
          slotProps={{ input: INPUT_PROPS }}
        />
      </div>

      {/* <div className="agreement">
        <Checkbox
          name="agreement"
          size="small"
          color="secondary"
          label={
            <FlexBox flexWrap="wrap" alignItems="center" justifyContent="flex-start" gap={1}>
              <Box display={{ sm: "inline-block", xs: "none" }}>By signing up, you agree to</Box>
              <Box display={{ sm: "none", xs: "inline-block" }}>Accept Our</Box>
              <BoxLink title="Terms & Condition" href="/" />
            </FlexBox>
          }
        />
      </div> */}

      <Button
        fullWidth
        size="large"
        type="submit"
        color="primary"
        variant="contained"
        loading={isSubmitting}
      >
        Create an Account
      </Button>
    </FormProvider>
  );
}
