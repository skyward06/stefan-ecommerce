import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { FOOTER_KEYS } from "utils/constants";
import { createSettings, updateSettings } from "services/settings";
import Setting from "models/Setting.model";
import { parseJson } from "lib/helpers";

const validationSchema = z.object({
  logo: z.string().optional(),
  description: z.string().optional()
});

type FormValues = z.infer<typeof validationSchema>;

export default function useFooterInfo(settings: Setting) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const values = parseJson<FormValues>(settings?.value);

  const initialValues = {
    logo: values?.logo || "",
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
    try {
      if (settings?.id) {
        await updateSettings(settings.id, { value: JSON.stringify(values) });
      } else {
        await createSettings({
          name: FOOTER_KEYS.footerInfo,
          value: JSON.stringify(values)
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

  return { methods, isSubmitting, handleSubmitForm };
}
