"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@mui/material/Button";
import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";
import apiClient from "lib/api";

interface Props {
  itemId: string;
  quantity: number;
  isDecrement?: boolean;
}

export default function QuantityButton({ quantity, itemId, isDecrement }: Props) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleUpdateQuantity = useCallback(async () => {
    try {
      setLoading(true);
      if (isDecrement) {
        await apiClient.patch(`/carts/${itemId}`, { quantity: 1 });
      } else {
        await apiClient.post(`/carts/${itemId}`, { quantity: 1 });
      }
      router.refresh();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
      console.error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [isDecrement, itemId, router]);

  return (
    <Button
      color="primary"
      loading={loading}
      variant="outlined"
      onClick={handleUpdateQuantity}
      disabled={isDecrement && quantity === 1}
      sx={{ p: "5px" }}
    >
      {isDecrement ? <Remove fontSize="small" /> : <Add fontSize="small" />}
    </Button>
  );
}
