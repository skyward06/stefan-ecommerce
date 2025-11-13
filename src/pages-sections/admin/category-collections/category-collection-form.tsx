"use client";

import { Controller } from "react-hook-form";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Select from "@mui/material/Select";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import MenuItem from "@mui/material/MenuItem";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import ListItemText from "@mui/material/ListItemText";
import OutlinedInput from "@mui/material/OutlinedInput";
import FormHelperText from "@mui/material/FormHelperText";

import { FormProvider, TextField } from "components/form-hook";
import useCollectionForm from "./hooks/use-category-collection-form";
import { CategoryCollection } from "./types";

interface Props {
  collection?: CategoryCollection;
  categories: { id: string; name: string }[];
}

export default function CategoryCollectionForm({ categories, collection }: Props) {
  const { methods, isSubmitting, handleSubmitForm } = useCollectionForm({ collection });

  return (
    <Card className="p-3">
      <FormProvider methods={methods} onSubmit={handleSubmitForm}>
        <Grid container spacing={3}>
          <Grid size={12}>
            <TextField
              fullWidth
              name="name"
              label="Name"
              color="info"
              size="medium"
              placeholder="Name"
            />
          </Grid>

          <Grid size={12}>
            <Controller
              name="categories"
              control={methods.control}
              render={({ field, fieldState }) => (
                <FormControl fullWidth>
                  <InputLabel id="categories" error={Boolean(fieldState.error)}>
                    Categories
                  </InputLabel>

                  <Select
                    multiple
                    {...field}
                    renderValue={(selected) => {
                      return categories
                        .filter((category) => selected.includes(category.id))
                        .map((category) => category.name)
                        .join(", ");
                    }}
                    MenuProps={{
                      slotProps: {
                        paper: {
                          elevation: 1,
                          sx: { maxHeight: 500 }
                        }
                      }
                    }}
                    input={
                      <OutlinedInput
                        color="info"
                        label="Categories"
                        error={Boolean(fieldState.error)}
                      />
                    }
                  >
                    {categories.map(({ id, name }) => (
                      <MenuItem key={id} value={id}>
                        <Checkbox size="small" checked={field.value.indexOf(id) > -1} />
                        <ListItemText primary={name} />
                      </MenuItem>
                    ))}
                  </Select>

                  <FormHelperText error>{fieldState.error?.message}</FormHelperText>
                </FormControl>
              )}
            />
          </Grid>

          <Grid size={12}>
            <Button color="info" type="submit" variant="contained" loading={isSubmitting}>
              Save Collection
            </Button>
          </Grid>
        </Grid>
      </FormProvider>
    </Card>
  );
}
