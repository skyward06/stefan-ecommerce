import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { parseJson } from "lib/helpers";
import { SETTINGS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";
import Setting from "models/Setting.model";

const validationSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  author: z.string().optional(),
  keywords: z.string().optional()
});

type FormValues = z.infer<typeof validationSchema>;

export function useSeoForm(settings: Setting | null) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const values = parseJson<FormValues>(settings?.value);

  const initialValues = {
    title: values?.title || "",
    author: values?.author || "",
    keywords: values?.keywords || "",
    description: values?.description || ""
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
    const value = JSON.stringify(values);

    try {
      if (settings?.id) {
        await updateSettings(settings.id, { value });
      } else {
        await createSettings({ name: SETTINGS.seo, value });
      }

      successToast("Setting updated successfully");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  });

  return { methods, isSubmitting, handleSubmitForm };
}
