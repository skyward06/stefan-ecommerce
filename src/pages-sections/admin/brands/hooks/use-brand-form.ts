import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createBrand, updateBrand } from "services/brands";
import Brand from "models/Brand.model";

export function useBrandForm({ brand }: { brand?: Brand }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const validationSchema = z.object({
    isNew: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    name: brand ? z.string().optional() : z.string().nonempty("Name is required!"),
    logo: brand ? z.string().optional() : z.string().nonempty("Logo is required!"),
    categoryId: brand
      ? z.string().optional()
      : z.string().nonempty("Category is required!")
  });

  const initialValues = {
    name: brand?.name || "",
    logo: brand?.logo || "",
    categoryId: brand?.categoryId || "",
    isNew: brand?.isNew || false,
    isFeatured: brand?.isFeatured || false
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
      if (brand) {
        await updateBrand(brand.slug, values);
        successToast("Brand updated successfully!");
      } else {
        await createBrand({
          name: values.name!,
          logo: values.logo!,
          isNew: values.isNew!,
          categoryId: values.categoryId!,
          isFeatured: values.isFeatured!
        });

        successToast("Brand created successfully!");
        reset();
      }

      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return {
    methods,
    isSubmitting,
    handleSubmitForm
  };
}
