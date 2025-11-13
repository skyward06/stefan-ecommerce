import { useCallback, useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

import apiClient from "lib/api";

import { FormValues } from "./schema";
import { City } from "models/Shipping.model";

export function CitiesField() {
  const { watch, setValue } = useFormContext<FormValues>();
  const [cities, setCities] = useState<City[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const states = watch("states");

  const getCities = useCallback(async (stateIds: { id: string }[]) => {
    setIsLoading(true);

    try {
      const query = stateIds.map((state) => `stateId=${state.id}`).join("&");
      const response = await apiClient.get(`/cities?${query}`);
      setCities(response.data);
    } catch (error) {
      setCities([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (states?.length) {
      getCities(states);
    }
  }, [states, getCities]);

  return (
    <Autocomplete
      multiple
      id="cities"
      options={cities}
      loading={isLoading}
      disabled={!Boolean(states?.length)}
      value={watch("cities")}
      getOptionLabel={(option) => option.name}
      onChange={(_, values) => setValue("cities", values)}
      isOptionEqualToValue={(option, value) => option.id === value.id}
      renderInput={(params) => (
        <TextField
          {...params}
          fullWidth
          size="medium"
          label="Cities"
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
