import { startTransition, useCallback, useOptimistic } from "react";
import { useRouter } from "next/navigation";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

interface usePageRowOptions {
  slug: string;
  published: boolean;
}

export default function usePageRow({ published, slug }: usePageRowOptions) {
  const router = useRouter();

  const [isPublished, updateIsPublished] = useOptimistic(
    published,
    (_, newValue: boolean) => newValue
  );

  const { successToast, errorToast } = useToast();

  const handleDeletePage = useCallback(async () => {
    if (!window.confirm("Are you sure you want to delete this page?")) return;

    try {
      await apiClient.delete(`/pages/${slug}`);
      successToast("Page deleted successfully!");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  }, [slug, successToast, router, errorToast]);

  const handlePublishPage = useCallback(
    async (value: boolean) => {
      try {
        startTransition(() => {
          updateIsPublished(value);
        });

        await apiClient.patch(`/pages/${slug}`, { isPublished: value });

        router.refresh();
        successToast("Page updated successfully!");
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [slug, successToast, router, errorToast, updateIsPublished]
  );

  return {
    isPublished,
    handleDeletePage,
    handlePublishPage
  };
}
