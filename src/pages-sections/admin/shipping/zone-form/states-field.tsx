import { useCallback, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import apiClient from "lib/api";

import { FormValues } from "./schema";
import { State } from "models/Shipping.model";

export function StatesField() {
  const { watch, setValue } = useFormContext<FormValues>();
  const [states, setStates] = useState<State[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const countries = watch("countries");

  const getStates = useCallback(async (countryIds: { id: string }[]) => {
    setIsLoading(true);

    try {
      const query = countryIds.map((country) => `countryId=${country.id}`).join("&");
      const response = await apiClient.get(`/states?${query}`);
      setStates(response.data);
    } catch (error) {
      setStates([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (countries?.length) {
      getStates(countries);
    }
  }, [countries, getStates]);

  return (
    <Autocomplete
      multiple
      id="states"
      options={states}
      loading={isLoading}
      disabled={!Boolean(countries?.length)}
      value={watch("states")}
      getOptionKey={(option) => option.id}
      getOptionLabel={(option) => option.name}
      onChange={(_, values) => {
        if (values.length === 0) {
          setValue("cities", []);
        }

        setValue("states", values);
      }}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          size="medium"
          label="States"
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
