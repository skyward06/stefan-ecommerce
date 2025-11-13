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
import { Country } from "models/Shipping.model";

const validationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  code: z.string().trim().nonempty("Code is required!")
});

interface Props {
  open: boolean;
  onClose: () => void;
  country?: Country | null;
}

export function CountryForm({ open, onClose, country }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    name: country?.name || "",
    code: country?.code || ""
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
    try {
      if (country) {
        await apiClient.patch(`/countries/${country.id}`, values);
        successToast("Country updated successfully");
      } else {
        await apiClient.post("/countries", values);
        successToast("Country created successfully");
      }

      router.refresh();
      onClose();
    } catch (error) {
      errorToast((error as Error).message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Add new Country</DialogTitle>

      <DialogContent>
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack spacing={2} mt={1}>
            <TextField fullWidth color="info" name="name" label="Name" />
            <TextField fullWidth color="info" size="small" name="code" label="Code" />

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
                type="submit"
                color="primary"
                variant="contained"
                loading={isSubmitting}
                onClick={handleSubmitForm}
              >
                Save Country
              </Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
