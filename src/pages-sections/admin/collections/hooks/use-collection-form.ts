import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createCollection, updateCollection } from "services/collection";
import Collection from "models/Collection.model";

const validationSchema = z.object({
  name: z.string().trim().nonempty("Name is required!"),
  products: z.array(z.string()).min(3, "At least 3 product required")
});

export default function useCollectionForm({ collection }: { collection?: Collection }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    name: collection?.name || "",
    products: collection?.products.map(({ id }) => id) || []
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
        await updateCollection(collection.slug, {
          name: values.name,
          products: values.products
        });
        successToast("Collection updated successfully");
      } else {
        await createCollection({
          name: values.name,
          products: values.products
        });
        successToast("Collection created successfully");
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
