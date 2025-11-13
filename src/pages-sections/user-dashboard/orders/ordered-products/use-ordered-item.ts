import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import useToast from "hooks/useToast";
import { createReview } from "services/reviews";

export default function useOrderedItem() {
  const { errorToast, successToast } = useToast();

  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [selectProduct, setSelectProduct] = useState("");

  const handleOpenModal = useCallback((id: string) => {
    setOpenModal(true);
    setSelectProduct(id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectProduct("");
  }, []);

  const handleSubmitReview = useCallback(
    async (rating: number, comment: string) => {
      try {
        setLoading(true);
        if (!rating || !comment) {
          setError("Rating & Comment must be required!");
          return;
        }

        await createReview({ rating, comment, productId: selectProduct });
        successToast("Review created successfully!");
        handleCloseModal();
        router.refresh();
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        errorToast(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [errorToast, successToast, selectProduct, router, handleCloseModal]
  );

  return {
    error,
    loading,
    openModal,
    handleCloseModal,
    handleOpenModal,
    handleSubmitReview
  };
}
