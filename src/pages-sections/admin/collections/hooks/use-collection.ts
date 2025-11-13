import { useRouter } from "next/navigation";

import { deleteCollection } from "services/collection";
import useToast from "hooks/useToast";

export default function useCollection(slug: string) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteCollection = async () => {
    if (window.confirm("Are you sure you want to delete?")) {
      try {
        await deleteCollection(slug);
        successToast("Collection deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  };

  return { handleDeleteCollection };
}
