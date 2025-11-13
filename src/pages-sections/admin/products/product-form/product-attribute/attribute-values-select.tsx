import { Controller, useFormContext } from "react-hook-form";
import Grid from "@mui/material/Grid";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";

import type { Attribute } from "../types";
import type { InitialValues } from "../initial-values";

const SLOT_PROPS = {
  select: {
    multiple: true,
    MenuProps: {
      elevation: 2,
      sx: { maxHeight: 500 }
    }
  }
};

interface Props {
  attributes: Attribute[];
}

export function AttributeValuesSelect({ attributes }: Props) {
  const { control, watch } = useFormContext<InitialValues>();

  const selectedAttributeIds = watch("attributes");
  const selectedAttributeValues = watch("attributeValues");

  if (!selectedAttributeIds?.length) return null;

  const selectedAttributes = Object.keys(selectedAttributeValues);
  const attributesMap = new Map(attributes.map((attr) => [attr.id, attr]));

  return selectedAttributes.map((key) => {
    const attr = attributesMap.get(key);
    if (!attr) return null;

    return (
      <Grid key={key} size={12}>
        <Controller
          control={control}
          name={`attributeValues.${key}`}
          render={({ field, fieldState: { invalid, error } }) => (
            <TextField
              {...field}
              select
              fullWidth
              size="medium"
              placeholder="Select Values"
              label={`Select ${attr.name} Values`}
              error={invalid}
              helperText={error?.message}
              slotProps={SLOT_PROPS}
            >
              {attr.values.map(({ value, id }) => (
                <MenuItem value={id} key={id}>
                  {value}
                </MenuItem>
              ))}
            </TextField>
          )}
        />
      </Grid>
    );
  });
}
