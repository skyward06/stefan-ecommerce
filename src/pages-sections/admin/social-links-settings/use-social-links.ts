import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import { createSocialLinks } from "services/social-links";
import { Links } from "./types";

const validationSchema = z.object({
  twitter: z.string().optional(),
  youtube: z.string().optional(),
  facebook: z.string().optional(),
  appStore: z.string().optional(),
  instagram: z.string().optional(),
  playStore: z.string().optional()
});

export default function useSocialLinks(socialLinks: Links) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    twitter: socialLinks?.twitter || "",
    youtube: socialLinks?.youtube || "",
    facebook: socialLinks?.facebook || "",
    appStore: socialLinks?.appStore || "",
    instagram: socialLinks?.instagram || "",
    playStore: socialLinks?.playStore || ""
  };

  const methods = useForm({
    defaultValues: initialValues,
    resolver: zodResolver(validationSchema)
  });

  const {
    handleSubmit,
    formState: { isSubmitting }
  } = methods;

  const handleSubmitForm = handleSubmit(async (values) => {
    try {
      createSocialLinks(values);
      successToast("Added social links successfully");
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
