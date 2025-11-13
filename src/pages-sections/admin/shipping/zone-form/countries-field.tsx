import { useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import { FormValues } from "./schema";
import { IdName } from "models/Shipping.model";

interface Props {
  countries: IdName[];
}

export function CountriesField({ countries }: Props) {
  const { watch, setValue } = useFormContext<FormValues>();

  return (
    <Autocomplete
      multiple
      id="countries"
      options={countries}
      value={watch("countries")}
      getOptionLabel={(option) => option.name}
      onChange={(_, values) => {
        if (values.length === 0) {
          setValue("states", []);
          setValue("cities", []);
          setValue("shippingMethods", []);
        }

        setValue("countries", values);
      }}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          size="medium"
          label="Countries"
          slotProps={{
            input: {
              ...params.InputProps,
              type: "search"
            }
          }}
        />
      )}
    />
  );
}
