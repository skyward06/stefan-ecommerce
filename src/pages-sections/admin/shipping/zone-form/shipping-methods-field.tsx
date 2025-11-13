import { useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import { FormValues } from "./schema";
import { IdName } from "models/Shipping.model";

interface Props {
  shippingMethods: IdName[];
}

export function ShippingMethodsField({ shippingMethods }: Props) {
  const { watch, setValue } = useFormContext<FormValues>();

  const countries = watch("countries");

  return (
    <Autocomplete
      multiple
      id="shippingMethods"
      options={shippingMethods}
      disabled={!Boolean(countries?.length)}
      value={watch("shippingMethods")}
      getOptionLabel={(option) => option.name}
      onChange={(_, values) => setValue("shippingMethods", values)}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          size="medium"
          label="Shipping Methods"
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
