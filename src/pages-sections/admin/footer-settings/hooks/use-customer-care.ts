import { useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createSettings, updateSettings } from "services/settings";
import { FOOTER_KEYS } from "utils/constants";
import Setting from "models/Setting.model";

const validationSchema = z.object({
  links: z.array(
    z.object({
      id: z.string().optional(),
      name: z.string().nonempty("Name is required"),
      link: z.string().nonempty("Link is required")
    })
  )
});

type FormValues = z.infer<typeof validationSchema>;

export default function useCustomerCare(settings: Setting) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const initialValues = {
    links: settings?.value ? JSON.parse(settings.value) : []
  };

  const methods = useForm<FormValues>({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      if (settings?.id) {
        await updateSettings(settings.id, {
          value: JSON.stringify(values.links)
        });
      } else {
        await createSettings({
          name: FOOTER_KEYS.customerCare,
          value: JSON.stringify(values.links)
        });
      }

      successToast("Setting updated successfully");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  const { fields, append, remove } = useFieldArray({
    control: methods.control,
    name: "links"
  });

  return {
    methods,
    fields,
    append,
    remove,
    isSubmitting,
    handleSubmitForm
  };
}
