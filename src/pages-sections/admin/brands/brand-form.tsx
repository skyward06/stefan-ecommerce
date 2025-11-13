"use client";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import MenuItem from "@mui/material/MenuItem";

import { useBrandForm } from "./hooks/use-brand-form";

import { FormProvider, TextField, Checkbox, UploadField } from "components/form-hook";
import Brand from "models/Brand.model";

interface Props {
  brand?: Brand;
  categories: Pick<Brand, "id" | "name">[];
}

export default function BrandForm({ brand, categories }: Props) {
  const { handleSubmitForm, isSubmitting, methods } = useBrandForm({ brand });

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
            <TextField
              select
              fullWidth
              color="info"
              size="medium"
              name="categoryId"
              placeholder="Category"
              label="Select Category"
              slotProps={{
                select: {
                  MenuProps: {
                    elevation: 2,
                    sx: { maxHeight: 500 }
                  }
                }
              }}
            >
              <MenuItem value="">Select Category</MenuItem>
              {categories.map(({ name, id }) => (
                <MenuItem value={id} key={id}>
                  {name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={12}>
            <UploadField name="logo" />
          </Grid>

          <Grid size={12}>
            <Checkbox label="Featured brand" color="info" name="isFeatured" />
            <Checkbox label="New brand" color="info" name="isNew" />
          </Grid>

          <Grid size={12}>
            <Button loading={isSubmitting} variant="contained" color="info" type="submit">
              Save category
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
