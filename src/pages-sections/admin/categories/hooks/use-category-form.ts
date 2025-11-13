import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import { Category } from "../types";

export function useCategoryForm({ category }: { category?: Category }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const validationSchema = z.object({
    isNew: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    parentCategoryId: z.string().optional(),
    name: category ? z.string().optional() : z.string().nonempty("Name is required!"),
    // icon: category ? z.string().optional() : z.string().nonempty("Icon is required!")
    icon: z.string().nonempty("Icon is required!")
  });

  const initialValues = {
    name: category?.name || "",
    icon: category?.icon || "",
    isNew: category?.isNew || false,
    isFeatured: category?.isFeatured || false,
    parentCategoryId: category?.parentCategoryId || ""
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      if (category) {
        await apiClient.patch(`/categories/${category.slug}`, values);
        successToast("Category updated successfully");
      } else {
        await apiClient.post("/categories", values);
        successToast("Category created successfully");
        reset();
      }

      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { methods, isSubmitting, handleSubmitForm };
}
