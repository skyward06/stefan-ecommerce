import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import Stack from "@mui/material/Stack";
import Dialog from "@mui/material/Dialog";
import Button from "@mui/material/Button";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";

import useToast from "hooks/useToast";
import { FormProvider, TextField } from "components/form-hook";

import apiClient from "lib/api";
import { ShippingMethod } from "models/Shipping.model";

const validationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  rate: z.string().trim().nonempty("Shipping Rate is required!")
});

interface Props {
  open: boolean;
  onClose: () => void;
  method?: ShippingMethod | null;
}

export function ShippingMethodForm({ open, onClose, method }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    name: method?.name || "",
    rate: method?.shippingRates[0]?.rate?.toString() || ""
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
      name: values.name,
      rate: Number(values.rate)
    };

    try {
      if (method?.id) {
        await apiClient.patch(`/shipping-methods/${method.id}`, payload);
        successToast("Shipping Method updated successfully");
      } else {
        await apiClient.post("/shipping-methods", payload);
        successToast("Shipping Method created successfully");
      }

      router.refresh();
      onClose();
    } catch (error) {
      errorToast((error as Error).message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Add Shipping Method</DialogTitle>

      <DialogContent>
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack spacing={2} mt={1}>
            <TextField fullWidth color="info" name="name" label="Name" />

            <TextField
              acceptOnlyNumbers
              fullWidth
              color="info"
              name="rate"
              label="Rate"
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
                type="submit"
                variant="contained"
                loading={isSubmitting}
                onClick={handleSubmitForm}
              >
                Save Method
              </Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
