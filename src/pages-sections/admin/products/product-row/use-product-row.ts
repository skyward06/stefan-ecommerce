import { useCallback, useState } from "react";
import { useRouter, usePathname } from "next/navigation";

import useToast from "hooks/useToast";
import { updateProduct, deleteProduct } from "services/products";

interface Props {
  slug: string;
  published: boolean;
}

export default function useProductRow({ published, slug }: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const { successToast, errorToast } = useToast();
  const [productPublish, setProductPublish] = useState(published);

  const isVendor = pathname.includes("/vendor");

  const handleProductPublish = useCallback(
    (value: boolean) => async () => {
      try {
        setProductPublish(value);
        await updateProduct(slug, { isPublished: value });
        successToast("Product updated successfully!");
        router.refresh();
      } catch (error) {
        setProductPublish(!value);
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [slug, successToast, errorToast, router]
  );

  const handleDeleteProduct = useCallback(async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await deleteProduct(slug);
      successToast("Product deleted successfully!");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  }, [slug, successToast, errorToast, router]);

  return {
    productPublish,
    isVendor,
    handleDeleteProduct,
    handleProductPublish
  };
}
