import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import useToast from "hooks/useToast";
import { deleteBrand, updateBrand } from "services/brands";

interface useBrandRowOptions {
  slug: string;
  featured: boolean;
}

export default function useBrandRow({ featured, slug }: useBrandRowOptions) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [isFeatured, setIsFeatured] = useState(featured);

  const handleDeleteBrand = useCallback(async () => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      try {
        await deleteBrand(slug);
        successToast("Brand deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  }, [slug, successToast, router, errorToast]);

  const handleUpdateBrand = useCallback(
    (value: boolean) => async () => {
      try {
        setIsFeatured(value);
        await updateBrand(slug, { isFeatured: value });
        router.refresh();
        successToast("Brand updated successfully!");
      } catch (error) {
        setIsFeatured(!value);
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [slug, successToast, router, errorToast]
  );

  return { isFeatured, handleUpdateBrand, handleDeleteBrand };
}
