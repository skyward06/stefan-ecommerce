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
import { AutocompleteBox, FormProvider, TextField } from "components/form-hook";

import apiClient from "lib/api";
import { State, City } from "models/Shipping.model";

const validationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  stateId: z.string().trim().nonempty("State is required!")
});

interface Props {
  open: boolean;
  onClose: () => void;
  states: State[];
  city?: City | null;
}

export function CityForm({ open, onClose, states, city }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    name: city?.name || "",
    stateId: city?.stateId || ""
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
      if (city?.id) {
        await apiClient.patch(`/cities/${city.id}`, values);
        successToast("City updated successfully");
      } else {
        await apiClient.post("/cities", values);
        successToast("City created successfully");
      }

      router.refresh();
      onClose();
    } catch (error) {
      errorToast((error as Error).message);
    }
  });

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <DialogTitle>Add new City</DialogTitle>

      <DialogContent>
        <FormProvider methods={methods} onSubmit={handleSubmitForm}>
          <Stack spacing={2} mt={1}>
            <TextField fullWidth color="info" name="name" label="Name" />
            <AutocompleteBox name="stateId" label="State" options={states} />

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
                Save City
              </Button>
            </Stack>
          </Stack>
        </FormProvider>
      </DialogContent>
    </Dialog>
  );
}
