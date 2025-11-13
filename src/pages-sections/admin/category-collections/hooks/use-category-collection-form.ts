import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import { CategoryCollection } from "../types";

interface Props {
  collection?: CategoryCollection;
}

export default function useCollectionForm({ collection }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const validationSchema = z.object({
    name: z.string().trim().nonempty("Name is required!"),
    categories: z.array(z.string()).min(3, "At least 3 category required")
  });

  const initialValues = {
    name: collection?.name || "",
    categories: collection?.categories.map(({ id }) => id) || []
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
      if (collection) {
        await apiClient.patch(`/category-collections/${collection.slug}`, values);
        successToast("Collection updated successfully");
      } else {
        await apiClient.post("/category-collections", values);
        successToast("Collection created successfully");
        reset();
      }

      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Something went wrong";
      errorToast(errorMessage);
    }
  });

  return {
    methods,
    isSubmitting,
    handleSubmitForm
  };
}
