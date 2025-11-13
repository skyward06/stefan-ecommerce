"use client";

import { Controller } from "react-hook-form";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";

import { FormProvider, TextField } from "components/form-hook";
import ProfilePicUpload from "./profile-pic-upload";
import useProfileForm from "./use-profile-form";
import User from "models/User.model";

export default function ProfileEditForm({ user }: { user: User }) {
  const { methods, isSubmitting, handleFormSubmit } = useProfileForm({ user });

  return (
    <Card className="p-2">
      <FormProvider methods={methods} onSubmit={handleFormSubmit}>
        <Grid container spacing={3}>
          <Grid size={12}>
            <ProfilePicUpload userImage={user.image!} />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField fullWidth size="medium" name="firstName" label="First Name" />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField fullWidth size="medium" name="lastName" label="Last Name" />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField fullWidth size="medium" name="phone" label="Phone" />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <Controller
              name="dateOfBirth"
              control={methods.control}
              render={({ field }) => (
                <DatePicker
                  label="Date of Birth"
                  {...field}
                  slotProps={{ textField: { fullWidth: true } }}
                />
              )}
            />
          </Grid>

          <Grid size={12}>
            <TextField fullWidth size="medium" name="bio" label="You bio" />
          </Grid>

          <Grid size={12}>
            <Button
              type="submit"
              color="primary"
              variant="contained"
              loading={isSubmitting}
            >
              Save Changes
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
