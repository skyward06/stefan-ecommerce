import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createService, updateService } from "services/services";
import Service from "models/Service.model";

const validationSchema = z.object({
  title: z.string().trim().nonempty("Title is required!"),
  icon: z.string().trim().nonempty("Icon is required!"),
  description: z.string().trim().nonempty("Description is required!")
});

export function useServiceForm({ service }: { service?: Service }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    title: service?.title || "",
    icon: service?.icon || "",
    description: service?.description || ""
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
      if (service) {
        await updateService(service.id, values);
        successToast("Service updated successfully");
      } else {
        await createService(values);
        successToast("Service created successfully");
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
