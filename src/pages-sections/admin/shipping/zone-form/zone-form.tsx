import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";

import apiClient from "lib/api";
import useToast from "hooks/useToast";

import { StatesField } from "./states-field";
import { CitiesField } from "./cities-field";
import { CountriesField } from "./countries-field";
import { ShippingMethodsField } from "./shipping-methods-field";
import { FormProvider, TextField } from "components/form-hook";

import { IdName, ShippingZone } from "models/Shipping.model";
import { FormValues, validationSchema } from "./schema";

interface Props {
  open: boolean;
  onClose: () => void;
  zone?: ShippingZone | null;
  countries: IdName[];
  shippingMethods: IdName[];
}

export function ZoneForm({ zone, open, onClose, countries, shippingMethods }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues: FormValues = {
    name: zone?.name || "",
    cities: zone?.cities || [],
    states: zone?.states || [],
    countries: zone?.countries || [],
    shippingMethods: zone?.shippingMethods || []
  };

  const methods = useForm<FormValues>({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    const payload = {
      name: values.name,
      cityIds: values.cities?.map((city) => city.id),
      stateIds: values.states?.map((state) => state.id),
      countryIds: values.countries?.map((country) => country.id),
      shippingMethodIds: values.shippingMethods?.map((sm) => sm.id)
    };

    try {
      if (zone?.id) {
        await apiClient.patch(`/shipping-zones/${zone.id}`, payload);
        successToast("Shipping zone updated successfully");
      } else {
        await apiClient.post("/shipping-zones", payload);
        successToast("Shipping zone created successfully");
      }

      router.refresh();
      onClose();
    } catch (error) {
      errorToast((error as Error).message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>Add Shipping Zone</DialogTitle>

      <DialogContent>
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack spacing={2} mt={1}>
            <TextField
              fullWidth
              size="medium"
              color="info"
              name="name"
              label="Name"
              placeholder="BD - Dhaka City Zone"
            />

            <CountriesField countries={countries} />

            <StatesField />

            <CitiesField />

            <ShippingMethodsField shippingMethods={shippingMethods} />

            <Stack direction="row" spacing={2} pt={2} justifyContent="end">
              <Button
                onClick={onClose}
                color="secondary"
                variant="outlined"
                loading={isSubmitting}
              >
                Cancel
              </Button>

              <Button
                disableElevation
                color="primary"
                variant="contained"
                loading={isSubmitting}
                onClick={handleSubmitForm}
              >
                Save Zone
              </Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
