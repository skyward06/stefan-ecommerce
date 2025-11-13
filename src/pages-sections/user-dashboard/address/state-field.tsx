import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

import { AutocompleteBox } from "components/form-hook";
import apiClient from "lib/api";

import { IdName } from "models/Shipping.model";

export function StateField() {
  const { watch } = useFormContext();
  const [states, setStates] = useState<IdName[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const countryId = watch("countryId");

  useEffect(() => {
    if (countryId) {
      setIsLoading(true);
      apiClient
        .get(`/states?countryId=${countryId}`)
        .then((res) => setStates(res.data))
        .finally(() => setIsLoading(false));
    }
  }, [countryId]);

  return (
    <AutocompleteBox
      label="State"
      name="stateId"
      aria-label="State"
      options={states}
      loading={isLoading}
      disabled={!countryId}
    />
  );
}
