"use client";

import { useCallback, useMemo, useState, memo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import apiClient from "lib/api";
import { Variant } from "../types";

interface AddToCartButtonProps {
  id: string;
  price: number;
  quantity: number;
  variants: Variant[];
  attributeIDs: string[];
}

function AddToCartButton({
  id,
  price,
  quantity,
  variants,
  attributeIDs
}: AddToCartButtonProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleAddToCart = useCallback(
    async (variantId?: string) => {
      try {
        setError("");
        setLoading(true);

        await apiClient.post("/carts", {
          price,
          variantId,
          quantity: 1,
          productId: id
        });

        router.refresh();
      } catch (err) {
        const error = err instanceof Error ? err.message : "Failed to add item to cart";
        setError(error);
      } finally {
        setLoading(false);
      }
    },
    [id, price, router]
  );

  const combinations = useMemo(() => {
    return variants.map((variant) => {
      const attributeValueMap = new Map(
        variant.attributeValues.map((val) => [val.attributeId, val.value.toLowerCase()])
      );

      const selectedOptions = variant.attributes.map((attr) => ({
        name: attr.name.toLowerCase(),
        value: attributeValueMap.get(attr.id) || ""
      }));

      return {
        selectedOptions,
        id: variant.id,
        name: variant.name,
        availableForSale: variant.quantity > 0
      };
    });
  }, [variants]);

  const selectedVariant = useMemo(() => {
    if (combinations.length === 0) return null;

    return combinations.find((combination) =>
      combination.selectedOptions.every(
        (option) => option.value === searchParams.get(option.name)
      )
    );
  }, [combinations, searchParams]);

  //  IF PRODUCT IS OUT OF STOCK
  if (quantity < 1) {
    return (
      <Button aria-disabled disabled size="large" color="primary" variant="contained">
        Out Of Stock
      </Button>
    );
  }

  //  IF PRODUCT HAS NO VARIANTS, ATTRIBUTES
  if (variants.length === 0 && attributeIDs.length === 0) {
    return (
      <Button
        loading={loading}
        size="large"
        color="primary"
        variant="contained"
        onClick={() => handleAddToCart()}
      >
        Add to Cart
      </Button>
    );
  }

  return (
    <>
      <Button
        loading={loading}
        size="large"
        color="primary"
        variant="contained"
        disabled={!selectedVariant}
        onClick={() => handleAddToCart(selectedVariant?.id)}
      >
        {selectedVariant ? "Add to Cart" : "Select Options"}
      </Button>

      {error && (
        <Typography variant="body1" color="error" sx={{ mt: 1 }}>
          {error}
        </Typography>
      )}
    </>
  );
}

export default memo(AddToCartButton);
