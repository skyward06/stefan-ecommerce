import { usePathname, useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import useToast from "hooks/useToast";
import { InitialValues, initialValues, validationSchema } from "./initial-values";
import type { Product } from "./types";

import { createProduct, updateProduct } from "services/products";

export function useProductForm({ product }: { product?: Product }) {
  const router = useRouter();
  const pathname = usePathname();
  const { successToast, errorToast } = useToast();

  const methods = useForm<InitialValues>({
    defaultValues: initialValues(product),
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    // RESHAPE THE ATTRIBUTE VALUES
    const attributeValues = Object.values(values.attributeValues).flat();

    const requestBody = { ...values, attributeValues };

    try {
      if (product) {
        await updateProduct(product.slug, requestBody);
        successToast("Product updated successfully!");
      } else {
        const { data: product } = await createProduct(requestBody);
        successToast("Product created successfully!");

        // REDIRECT TO THE CORRECT PAGE
        if (pathname.includes("/vendor")) {
          router.push(`/vendor/products/${product.slug}`);
        } else if (pathname.includes("/admin")) {
          router.push(`/admin/products/${product.slug}`);
        }
      }

      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { handleSubmitForm, methods, isSubmitting };
}
