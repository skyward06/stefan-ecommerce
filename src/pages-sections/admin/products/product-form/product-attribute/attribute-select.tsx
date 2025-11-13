import { memo, useCallback } from "react";
import { useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import type { Attribute } from "../types";
import type { InitialValues } from "../initial-values";

interface Props {
  attributes: Attribute[];
}

export const AttributeSelect = memo(({ attributes }: Props) => {
  const { setValue, watch } = useFormContext<InitialValues>();

  const handleAttributeValuesChange = useCallback(
    (values: string[]) => {
      if (values.length === 0) {
        setValue("attributeValues", {});
        return;
      }

      const updatedValues = values.reduce(
        (acc, item) => {
          acc[item] = watch("attributeValues")[item] || [];
          return acc;
        },
        {} as Record<string, string[]>
      );

      setValue("attributeValues", updatedValues);
    },
    [setValue, watch]
  );

  return (
    <Autocomplete
      freeSolo
      multiple
      fullWidth
      disableClearable
      id="attribute-autocomplete"
      options={attributes}
      getOptionKey={(opt) => (typeof opt === "string" ? opt : opt.name)}
      getOptionLabel={(opt) => (typeof opt === "string" ? opt : opt.name)}
      value={attributes.filter(({ id }) => watch("attributes")!.includes(id))}
      onChange={(_, values) => {
        const newValues = values.map((val) => (typeof val === "string" ? val : val.id));
        setValue("attributes", newValues);
        handleAttributeValuesChange(newValues);
      }}
      renderInput={(params) => (
        <TextField
          {...params}
          size="medium"
          label="Select Attributes"
          placeholder="Attributes"
        />
      )}
    />
  );
});

AttributeSelect.displayName = "AttributeSelect";
