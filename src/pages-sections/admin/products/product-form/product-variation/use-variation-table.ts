import { useCallback, useState } from "react";
import { useFormContext } from "react-hook-form";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

import type { InitialValues } from "../initial-values";

interface VariantBody {
  attributeId: string;
  attributeValue: string;
}

export function useVariationTable() {
  const { successToast, errorToast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { watch, setValue } = useFormContext<InitialValues>();

  const productId = watch("id");
  const price = watch("price");
  const quantity = watch("quantity");
  const attributeValues = watch("attributeValues");

  // CHECK FOR EMPTY ATTRIBUTES VALUES
  const haveEmptyAttributesValues = Object.values(attributeValues).some(
    (values) => values.length === 0
  );

  // GENERATE VARIANTS FROM ATTRIBUTE VALUES
  const makeVariants = useCallback((obj: Record<string, string[]>) => {
    const attributeIds = Object.keys(obj);

    function generateCombinations(index: number): VariantBody[][] {
      if (index === attributeIds.length) return [[]];

      const attrId = attributeIds[index];
      const attrValues = obj[attrId];
      const restVariants = generateCombinations(index + 1);

      return attrValues.flatMap((attrValue) =>
        restVariants.map((variant) => [
          { attributeId: attrId, attributeValue: attrValue },
          ...variant
        ])
      );
    }

    return generateCombinations(0);
  }, []);

  // RESHAPE VARIANTS FOR API PAYLOAD
  const reshapeVariants = useCallback(
    (variants: VariantBody[][]) => {
      return variants.map((variant) => ({
        price: price || 0,
        quantity: quantity || 0,
        attributeIds: variant.map((v) => v.attributeId),
        attributeValues: variant.map((v) => v.attributeValue)
      }));
    },
    [price, quantity]
  );

  const handleGenerateVariants = useCallback(async () => {
    if (!productId) return;

    const variants = makeVariants(attributeValues);
    const reshape = reshapeVariants(variants);

    if (reshape.length === 0) return;

    try {
      setIsSubmitting(true);

      const { data } = await apiClient.post("/product-variant", {
        variants: reshape,
        productId
      });

      setValue("variants", data);
      successToast("Variants created successfully");
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      errorToast(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  }, [
    productId,
    attributeValues,
    makeVariants,
    reshapeVariants,
    setValue,
    successToast,
    errorToast
  ]);

  return {
    isSubmitting,
    haveEmptyAttributesValues,
    handleGenerateVariants
  };
}
