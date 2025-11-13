import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import Page from "models/Page.model";

const validationSchema = z.object({
  title: z.string().nonempty("Title is required!"),
  route: z.string().nonempty("Route is required!"),
  content: z.string().optional(),
  seoTitle: z.string().optional(),
  seoDescription: z.string().optional(),
  metaKeywords: z.string().optional(),
  isPublished: z.boolean().optional()
});

export function usePageForm({ page }: { page?: Page }) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const initialValues = {
    title: page?.title || "",
    route: page?.route || "",
    content: page?.content || "",
    seoTitle: page?.seoTitle || "",
    seoDescription: page?.seoDescription || "",
    metaKeywords: page?.metaKeywords || "",
    isPublished: page?.isPublished || false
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
      if (page) {
        await apiClient.patch(`/pages/${page.slug}`, values);
        successToast("Page updated successfully!");
      } else {
        await apiClient.post("/pages", values);
        successToast("Page created successfully!");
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
