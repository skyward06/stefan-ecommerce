"use client";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import { AuthLabel, EyeToggleButton } from "components/auth";
import { TextField, FormProvider } from "components/form-hook";
import usePasswordVisible from "hooks/use-password-visible";
import useSellerRegister from "../hooks/use-seller-register";

export function SellerRegisterPageView() {
  const { handleSubmitForm, isSubmitting, methods } = useSellerRegister();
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

      <Divider sx={{ mb: 3, mt: 3 }} />

      <div className="mb-1">
        <AuthLabel>Shop Name</AuthLabel>
        <TextField fullWidth name="shopName" size="small" placeholder="Electronic Shop" />
      </div>

      <div className="mb-1">
        <AuthLabel>Shop Address</AuthLabel>
        <TextField
          fullWidth
          size="small"
          name="shopAddress"
          placeholder="123, Street, City, Country"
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
        Create a Seller Account
      </Button>
    </FormProvider>
  );
}
