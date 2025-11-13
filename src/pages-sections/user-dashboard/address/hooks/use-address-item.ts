import { useRouter } from "next/navigation";
import { useCallback } from "react";

import useToast from "hooks/useToast";
import { deleteAddress } from "services/address";

export function useAddressItem() {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteAddress = useCallback(
    async (id: string) => {
      if (window.confirm("Are you sure you want to delete this address?")) {
        try {
          await deleteAddress(id);
          successToast("Address deleted successfully!");
          router.refresh();
        } catch (error) {
          const errorMessage =
            error instanceof Error ? error.message : "An unknown error occurred";
          errorToast(errorMessage);
        }
      }
    },
    [errorToast, router, successToast]
  );

  return { handleDeleteAddress };
}
