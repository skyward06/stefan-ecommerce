import { useCallback } from "react";
import { useRouter } from "next/navigation";

import useToast from "hooks/useToast";
import { deleteManufacturer } from "services/manufacturers";

export default function useManufacturerRow(id: string) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteManufacturer = useCallback(async () => {
    if (window.confirm("Are you sure you want to delete this manufacturer?")) {
      try {
        await deleteManufacturer(id);
        successToast("Manufacturer deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  }, [id, successToast, router, errorToast]);

  return { handleDeleteManufacturer };
}
