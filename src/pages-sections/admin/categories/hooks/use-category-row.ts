import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

interface useCategoryRowOptions {
  slug: string;
  featured: boolean;
}

export default function useCategoryRow({ featured, slug }: useCategoryRowOptions) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [isFeatured, setIsFeatured] = useState(featured);

  const handleDeleteCategory = useCallback(async () => {
    if (!window.confirm("Are you sure you want to delete this category?")) return;

    await apiClient.delete(`/categories/${slug}`);
    successToast("Category deleted successfully!");
    router.refresh();
  }, [slug, successToast, router]);

  const handleUpdateCategory = useCallback(
    (value: boolean) => async () => {
      try {
        setIsFeatured(value);
        await apiClient.patch(`/categories/${slug}`, { isFeatured: value });
        successToast("Category updated successfully!");
        router.refresh();
      } catch (error) {
        setIsFeatured(!value);
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [slug, successToast, router, errorToast]
  );

  return { isFeatured, handleDeleteCategory, handleUpdateCategory };
}
