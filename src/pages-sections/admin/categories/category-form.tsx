"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import {
  FormProvider,
  TextField,
  Checkbox,
  UploadField,
  AutocompleteBox
} from "components/form-hook";
import { useCategoryForm } from "./hooks/use-category-form";
import { Category } from "./types";

interface Props {
  category?: Category;
  categories: Pick<Category, "id" | "name">[];
}

export default function CategoryForm({ categories, category }: Props) {
  const { handleSubmitForm, isSubmitting, methods } = useCategoryForm({ category });

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          <Grid size={{ md: 6, xs: 12 }}>
            <TextField
              fullWidth
              name="name"
              label="Name"
              color="info"
              size="medium"
              placeholder="Name"
            />
          </Grid>

          <Grid size={{ md: 6, xs: 12 }}>
            <AutocompleteBox
              options={categories}
              name="parentCategoryId"
              label="Select Parent Category"
            />
          </Grid>

          <Grid size={12}>
            <Typography variant="h6" mb={1}>
              Icon
            </Typography>

            <UploadField name="icon" />
          </Grid>

          <Grid size={12}>
            <Checkbox color="info" name="isFeatured" label="Featured Category" />
            <Checkbox color="info" name="isNew" label="New Category" />
          </Grid>

          <Grid size={12}>
            <Button loading={isSubmitting} variant="contained" type="submit" color="info">
              Save category
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
