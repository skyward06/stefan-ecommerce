import { useSnackbar } from "notistack";

export default function useToast() {
  const { enqueueSnackbar } = useSnackbar();

  const successToast = (message: string) => {
    enqueueSnackbar({ message, variant: "success" });
  };

  const errorToast = (message: string) => {
    enqueueSnackbar({ message, variant: "error" });
  };

  return { successToast, errorToast };
}
