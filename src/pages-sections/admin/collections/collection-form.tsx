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
import useCollectionForm from "./hooks/use-collection-form";
import Collection from "models/Collection.model";

interface Props {
  collection?: Collection;
  products: { id: string; name: string }[];
}

export default function CollectionForm({ products, collection }: Props) {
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
              name="products"
              control={methods.control}
              render={({ field, fieldState }) => (
                <FormControl fullWidth>
                  <InputLabel error={Boolean(fieldState.error)} id="products">
                    Products
                  </InputLabel>

                  <Select
                    multiple
                    {...field}
                    renderValue={(selected) => {
                      return products
                        .filter((product) => selected.includes(product.id))
                        .map((product) => product.name)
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
                        label="Products"
                        error={Boolean(fieldState.error)}
                      />
                    }
                  >
                    {products.map(({ id, name }) => (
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
