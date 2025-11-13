import { useCallback, useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import FormHelperText from "@mui/material/FormHelperText";

import apiClient from "lib/api";
import { currency } from "lib/helpers";

import { ShippingMethodCard } from "../styles";
import { APIShippingMethodsResult, ResponseShippingMethod } from "models/Shipping.model";

interface Props {
  setShippingRate: (rate: number) => void;
}

export default function ShippingMethodSelector({ setShippingRate }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [shippingMethods, setShippingMethods] = useState<ResponseShippingMethod[]>([]);

  const {
    watch,
    setError,
    clearErrors,
    formState: { errors }
  } = useFormContext();

  const addressId = watch("address");

  const getShippingMethods = useCallback(async () => {
    setIsLoading(true);
    clearErrors("shippingMethodId");

    try {
      const { data } = await apiClient.get<APIShippingMethodsResult>(
        `/shipping-methods?addressId=${addressId}`
      );

      if (data.totalMethods > 0) {
        setShippingMethods(data.shippingMethods);
        clearErrors("shippingMethodId");
      } else {
        setShippingMethods([]);
        setError("shippingMethodId", {
          message: data.message || "No shipping methods available"
        });
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      setError("shippingMethodId", { message: errorMessage });
    } finally {
      setIsLoading(false);
    }
  }, [addressId, setError, clearErrors]);

  useEffect(() => {
    if (addressId) {
      getShippingMethods();
    }
  }, [addressId, getShippingMethods]);

  return (
    <Card className="p-2 mb-2">
      <Typography variant="h4" sx={{ mb: 2 }}>
        Shipping Methods
      </Typography>

      <Grid container spacing={3}>
        {isLoading &&
          Array.from({ length: 3 }).map((_, index) => (
            <Grid size={{ md: 4, sm: 6, xs: 12 }} key={index}>
              <Skeleton variant="rectangular" height={80} sx={{ borderRadius: 2 }} />
            </Grid>
          ))}

        {!isLoading &&
          shippingMethods.length > 0 &&
          shippingMethods.map((item) => (
            <Grid size={{ md: 4, sm: 6, xs: 12 }} key={item.id}>
              <ShippingMethodItem item={item} setShippingRate={setShippingRate} />
            </Grid>
          ))}

        {errors.shippingMethodId && (
          <Grid size={12}>
            <FormHelperText error>
              {errors.shippingMethodId.message as string}
            </FormHelperText>
          </Grid>
        )}
      </Grid>
    </Card>
  );
}

function ShippingMethodItem({
  item,
  setShippingRate
}: {
  item: ResponseShippingMethod;
  setShippingRate: (rate: number) => void;
}) {
  const { setValue } = useFormContext();

  return (
    <Controller
      name="shippingMethodId"
      render={({ field, formState: { errors } }) => (
        <ShippingMethodCard
          active={item.id === field.value}
          error={Boolean(errors.shippingMethodId)}
          onClick={() => {
            field.onChange(item.id);
            setValue("shippingRateId", item.shippingRate?.id || "");
            setShippingRate(item.shippingRate?.rate || 0);
          }}
        >
          <Typography noWrap variant="h6">
            {item.name}
          </Typography>

          <Typography variant="body1">
            {currency(item.shippingRate?.rate || 0)}
          </Typography>
        </ShippingMethodCard>
      )}
    />
  );
}
