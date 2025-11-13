import { useCallback } from "react";
import { useRouter } from "next/navigation";
import useToast from "hooks/useToast";
import { deleteService } from "services/services";

export default function useServiceRow(id: string) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteService = useCallback(async () => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await deleteService(id);
        successToast("Service deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  }, [errorToast, id, router, successToast]);

  return { handleDeleteService };
}
