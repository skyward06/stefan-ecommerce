import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createAttribute, updateAttribute } from "services/attributes";
import { Attribute } from "../type";

export default function useAttribute({ attribute }: { attribute?: Attribute }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    values: "",
    name: attribute?.name || ""
  };

  const validationSchema = z.object({
    name: z.string().trim().nonempty("Name is required!"),
    values: !attribute
      ? z.string().trim().nonempty("Values is required!")
      : z.string().optional()
  });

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
      if (attribute) {
        await updateAttribute(values.name, attribute.slug);
        successToast("Attribute updated Successfully");
      } else {
        const attrValues = values.values!.split(",").map((item) => item.trim());
        await createAttribute({ name: values.name, values: attrValues });
        successToast("Attribute created Successfully");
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
