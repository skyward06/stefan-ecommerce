"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";

import { FormProvider, TextField } from "components/form-hook";
import { useUserForm } from "../hooks/use-user-form";
import User from "models/User.model";

interface Props {
  user?: User;
}

export default function UserForm({ user }: Props) {
  const { handleSubmitForm, isSubmitting, methods } = useUserForm({ user });

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              name="firstName"
              label="First Name"
              placeholder="John"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              name="lastName"
              label="Last Name"
              placeholder="Doe"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              name="email"
              type="email"
              label="Email"
              placeholder="john.doe@me.com"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              select
              fullWidth
              color="info"
              size="medium"
              name="role"
              label="Role"
              placeholder="Select Role"
            >
              <MenuItem value="ADMIN">Admin</MenuItem>
              <MenuItem value="SELLER">Seller</MenuItem>
              <MenuItem value="CUSTOMER">Customer</MenuItem>
            </TextField>
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              type="password"
              name="password"
              label="Password"
              placeholder="********"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              color="info"
              size="medium"
              type="password"
              name="confirmPassword"
              label="Confirm Password"
              placeholder="********"
            />
          </Grid>

          <Grid size={12}>
            <Button loading={isSubmitting} variant="contained" color="info" type="submit">
              Save
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
