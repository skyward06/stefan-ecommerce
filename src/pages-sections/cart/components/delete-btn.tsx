"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import IconButton from "@mui/material/IconButton";
import Close from "@mui/icons-material/Close";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

export default function DeleteButton({ itemId }: { itemId: string }) {
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();
  const { errorToast } = useToast();

  const handleDeleteItem = useCallback(async (id: string) => {
    try {
      setIsLoading(true);
      await apiClient.delete(`/carts/${id}`);
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <IconButton
      size="small"
      disabled={isLoading}
      onClick={() => handleDeleteItem(itemId)}
      sx={{ position: "absolute", right: 15, top: 15 }}
    >
      <Close fontSize="small" />
    </IconButton>
  );
}
