import { useEffect, useState } from "react";
import { useFormContext } from "react-hook-form";

import { AutocompleteBox } from "components/form-hook";
import apiClient from "lib/api";

import { IdName } from "models/Shipping.model";

export function CityField() {
  const { watch } = useFormContext();
  const [states, setStates] = useState<IdName[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const stateId = watch("stateId");

  useEffect(() => {
    if (stateId) {
      setIsLoading(true);
      apiClient
        .get(`/cities?stateId=${stateId}`)
        .then((res) => setStates(res.data))
        .finally(() => setIsLoading(false));
    }
  }, [stateId]);

  return (
    <AutocompleteBox
      label="City"
      name="cityId"
      aria-label="City"
      options={states}
      loading={isLoading}
      disabled={!stateId}
    />
  );
}
