import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";

import useToast from "hooks/useToast";
import { AutocompleteBox, FormProvider, TextField } from "components/form-hook";

import apiClient from "lib/api";
import { IdName, ShippingRate } from "models/Shipping.model";

const validationSchema = z.object({
  rate: z.string().trim().nonempty("Shipping Rate is required!"),
  shippingZoneId: z.string().trim().optional(),
  shippingMethodId: z.string().trim().nonempty("Shipping Method is required!")
});

interface Props {
  open: boolean;
  onClose: () => void;
  rate?: ShippingRate | null;
  shippingZones: IdName[];
  shippingMethods: IdName[];
}

export function RateForm({ open, onClose, rate, shippingZones, shippingMethods }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    rate: rate?.rate.toString() || "",
    shippingZoneId: rate?.shippingZone?.id || "",
    shippingMethodId: rate?.shippingMethod.id || ""
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    const payload = {
      ...values,
      rate: Number(values.rate)
    };

    try {
      if (rate?.id) {
        await apiClient.patch(`/shipping-rates/${rate.id}`, payload);
        successToast("Shipping Rate updated successfully");
      } else {
        await apiClient.post("/shipping-rates", payload);
        successToast("Shipping Rate created successfully");
      }

      router.refresh();
      onClose();
    } catch (error) {
      errorToast((error as Error).message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Add Shipping Rate</DialogTitle>

      <DialogContent>
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack spacing={2} mt={1}>
            <TextField
              fullWidth
              size="medium"
              color="info"
              name="rate"
              label="Shipping Rate"
              acceptOnlyNumbers
            />

            <AutocompleteBox
              name="shippingZoneId"
              label="Shipping Zone"
              options={shippingZones}
            />

            <AutocompleteBox
              name="shippingMethodId"
              label="Shipping Method"
              options={shippingMethods}
            />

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
                Save Shipping Rate
              </Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
