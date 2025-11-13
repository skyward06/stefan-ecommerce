import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createAttributeValue, deleteAttributeValue } from "services/attributes";

const validationSchema = z.object({
  name: z.string().nonempty("Name is required!")
});

export default function useEditAttribute(attrId: string) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const methods = useForm({
    defaultValues: { name: "" },
    resolver: zodResolver(validationSchema)
  });

  const {
    reset,
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      await createAttributeValue({ name: values.name, attributeId: attrId });
      successToast("New attribute value created Successfully");
      router.refresh();
      reset();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  const handleDeleteAttrValue = (id: string) => async () => {
    if (window.confirm("Are you want to delete this attribute value?")) {
      try {
        await deleteAttributeValue(id);
        successToast("Attribute Value deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  };

  return {
    methods,
    isSubmitting,
    handleSubmitForm,
    handleDeleteAttrValue
  };
}
