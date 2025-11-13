import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import Button from "@mui/material/Button";
import Add from "@mui/icons-material/Add";
import Remove from "@mui/icons-material/Remove";

import apiClient from "lib/api";
import useToast from "hooks/useToast";

interface QuantityButtonProps {
  itemId: string;
  quantity: number;
  isDecrement?: boolean;
}

export default function QuantityButton({
  quantity,
  itemId,
  isDecrement
}: QuantityButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const { errorToast } = useToast();

  const ENDPOINT = `/carts/${itemId}`;

  const handleUpdateQuantity = useCallback(async () => {
    try {
      setLoading(true);

      if (isDecrement) {
        await apiClient.patch(ENDPOINT, { quantity: 1 });
      } else {
        await apiClient.post(ENDPOINT, { quantity: 1 });
      }

      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [isDecrement, itemId, router, errorToast]);

  return (
    <Button
      size="small"
      color="primary"
      loading={loading}
      variant="outlined"
      onClick={handleUpdateQuantity}
      disabled={isDecrement && quantity === 1}
      sx={{ width: 24, height: 24, borderRadius: 1.5 }}
    >
      {isDecrement ? <Remove fontSize="small" /> : <Add fontSize="small" />}
    </Button>
  );
}
