"use client";

import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Shop from "@mui/icons-material/Shop";
import Apple from "@mui/icons-material/Apple";
import Twitter from "@mui/icons-material/Twitter";
import YouTube from "@mui/icons-material/YouTube";
import Facebook from "@mui/icons-material/Facebook";
import Instagram from "@mui/icons-material/Instagram";

import useSocialLinks from "./use-social-links";
import { FormProvider, TextField } from "components/form-hook";
import { Links } from "./types";

export default function SocialLinksForm({ socialLinks }: { socialLinks: Links }) {
  const { handleSubmitForm, isSubmitting, methods } = useSocialLinks(socialLinks);

  return (
    <FormProvider methods={methods} onSubmit={handleSubmitForm}>
      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            name="facebook"
            label="Facebook"
            placeholder="https://example.com"
            slotProps={{
              input: {
                startAdornment: <Facebook fontSize="small" color="info" sx={{ mr: 1 }} />
              }
            }}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            name="twitter"
            label="Twitter"
            placeholder="https://example.com"
            slotProps={{
              input: {
                startAdornment: <Twitter fontSize="small" color="info" sx={{ mr: 1 }} />
              }
            }}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            name="instagram"
            label="Instagram"
            placeholder="https://example.com"
            slotProps={{
              input: {
                startAdornment: <Instagram fontSize="small" color="info" sx={{ mr: 1 }} />
              }
            }}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            name="youtube"
            label="Youtube"
            placeholder="https://example.com"
            slotProps={{
              input: {
                startAdornment: <YouTube fontSize="small" color="info" sx={{ mr: 1 }} />
              }
            }}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            name="appStore"
            label="App Store"
            placeholder="https://example.com"
            slotProps={{
              input: {
                startAdornment: <Apple fontSize="small" color="info" sx={{ mr: 1 }} />
              }
            }}
          />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <TextField
            fullWidth
            size="medium"
            name="playStore"
            label="Play Store"
            placeholder="https://example.com"
            slotProps={{
              input: {
                startAdornment: <Shop fontSize="small" color="info" sx={{ mr: 1 }} />
              }
            }}
          />
        </Grid>

        <Grid size={12}>
          <Button loading={isSubmitting} type="submit" color="info" variant="contained">
            Save Changes
          </Button>
        </Grid>
      </Grid>
    </FormProvider>
  );
}
