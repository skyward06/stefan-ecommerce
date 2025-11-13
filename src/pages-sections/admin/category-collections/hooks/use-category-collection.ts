import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import useToast from "hooks/useToast";
import apiClient from "lib/api";

export default function useCategoryCollection(slug: string) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDeleteCollection = useCallback(async () => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    if (isDeleting) return;

    try {
      setIsDeleting(true);
      await apiClient.delete(`/category-collections/${slug}`);
      successToast("Collection deleted successfully!");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Something went wrong";
      errorToast(errorMessage);
    } finally {
      setIsDeleting(false);
    }
  }, [slug, router, successToast, errorToast, isDeleting]);

  return { handleDeleteCollection, isDeleting };
}
