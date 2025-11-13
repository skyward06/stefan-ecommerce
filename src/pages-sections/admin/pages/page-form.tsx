"use client";

import { Controller } from "react-hook-form";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";

import { Editor } from "components/editor";
import { FormProvider, TextField, Checkbox } from "components/form-hook";
import { usePageForm } from "./hooks/use-page-form";
import Page from "models/Page.model";

interface Props {
  page?: Page;
}

export default function PageForm({ page }: Props) {
  const { handleSubmitForm, isSubmitting, methods } = usePageForm({ page });

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              name="title"
              label="Title"
              color="info"
              size="medium"
              placeholder="Title"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              name="route"
              label="Route"
              color="info"
              size="medium"
              placeholder="terms"
            />
          </Grid>

          <Grid size={12}>
            <Controller
              control={methods.control}
              name="content"
              render={({ field }) => (
                <Editor
                  value={field.value}
                  onBlur={field.onBlur}
                  onChange={field.onChange}
                  sx={{ minHeight: 500 }}
                />
              )}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              name="seoTitle"
              label="SEO Title"
              color="info"
              size="medium"
              placeholder="SEO Title"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              name="seoDescription"
              label="SEO Description"
              color="info"
              size="medium"
              placeholder="SEO Description"
            />
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              name="metaKeywords"
              label="Meta Keywords"
              color="info"
              size="medium"
              placeholder="Keywords, Keywords, Keywords"
            />
          </Grid>

          <Grid size={12}>
            <Checkbox label="Published" color="info" name="isPublished" />
          </Grid>

          <Grid size={12}>
            <Button loading={isSubmitting} variant="contained" color="info" type="submit">
              Save page
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
