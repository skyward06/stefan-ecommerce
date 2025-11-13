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
import { IdName, State } from "models/Shipping.model";

const validationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  countryId: z.string().trim().nonempty("Country is required!")
});

interface Props {
  open: boolean;
  onClose: () => void;
  state?: State | null;
  countries: IdName[];
}

export function StateForm({ open, onClose, countries, state }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    name: state?.name || "",
    countryId: state?.country?.id || ""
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
      if (state?.id) {
        await apiClient.patch(`/states/${state.id}`, values);
        successToast("State updated successfully");
      } else {
        await apiClient.post("/states", values);
        successToast("State created successfully");
      }

      router.refresh();
      onClose();
    } catch (error) {
      errorToast((error as Error).message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Add new State</DialogTitle>

      <DialogContent>
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack spacing={2} mt={1}>
            <TextField fullWidth size="medium" color="info" name="name" label="Name" />
            <AutocompleteBox name="countryId" label="Country" options={countries} />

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
                Save State
              </Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
