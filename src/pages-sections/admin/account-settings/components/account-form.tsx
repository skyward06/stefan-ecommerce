"use client";

import { Controller } from "react-hook-form";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import ProfilePic from "./profile-pic";
import useAccountForm from "../hooks/use-account-form";
import { FormProvider, TextField } from "components/form-hook";
import { AccountFormProps } from "../types";

export default function AccountForm({ user }: AccountFormProps) {
  const { handleFormSubmit, isSubmitting, methods } = useAccountForm({ user });

  return (
    <FormProvider methods={methods} onSubmit={handleFormSubmit}>
      <ProfilePic image={user.image} />

      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <TextField fullWidth size="medium" name="firstName" label="First Name" />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField fullWidth size="medium" name="lastName" label="Last Name" />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <Controller
            name="dateOfBirth"
            control={methods.control}
            render={({ field }) => (
              <DatePicker
                label="Date of Birth"
                {...field}
                slotProps={{
                  textField: {
                    size: "medium",
                    fullWidth: true
                  }
                }}
              />
            )}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField fullWidth type="tel" name="phone" size="medium" label="Phone" />
        </Grid>

        <Grid size={12}>
          <TextField fullWidth name="bio" size="medium" label="Bio" />
        </Grid>

        {/* <Grid size={{ md: 6, xs: 12 }}>
          <TextField fullWidth size="medium" type="password" name="password" label="New Password" />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            type="password"
            name="confirmPassword"
            label="Confirm New Password"
          />
        </Grid> */}

        <Grid size={12}>
          <Button color="info" type="submit" variant="contained" loading={isSubmitting}>
            Save Changes
          </Button>
        </Grid>
      </Grid>
    </FormProvider>
  );
}
