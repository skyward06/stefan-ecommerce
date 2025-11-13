import { useCallback } from "react";
import { useFormContext } from "react-hook-form";
import debounce from "lodash/debounce";

import useToast from "hooks/useToast";
import { InitialValues } from "../initial-values";

import apiClient from "lib/api";

export function useVariationTableRow(index: number) {
  const { errorToast, successToast } = useToast();
  const { setValue, watch } = useFormContext<InitialValues>();

  const values = watch();

  const handleDeleteVariant = useCallback(async () => {
    const id = values.variants![index].id;
    if (!id) return;

    try {
      const confirmed = window.confirm("Are you sure you want to delete this variant?");
      if (!confirmed) return;

      await apiClient.delete(`/product-variant/${id}`);
      successToast("Variant deleted successfully!");

      // REMOVE THE VARIANT FROM THE PRODUCT FORM
      setValue(
        "variants",
        values.variants!.filter((variant) => variant.id !== id)
      );
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  }, [index, values.variants, setValue, errorToast, successToast]);

  const handleUpdateVariant = debounce(
    async (id: string, data: { price?: number; quantity?: number; sku?: string }) => {
      try {
        await apiClient.patch(`/product-variant/${id}`, data);
        successToast("Variant updated successfully!");
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    400
  );

  const handleOnChange = useCallback(
    (field: "price" | "quantity" | "sku", value: string) => {
      const id = values.variants![index].id;
      if (!id) return;

      if (field === "sku") {
        setValue(`variants.${index}.${field}`, value);
        handleUpdateVariant(id, { sku: value });
        return;
      }

      const numericValue = value === "" ? 0 : +value;
      setValue(`variants.${index}.${field}`, numericValue);
      handleUpdateVariant(id, { [field]: numericValue });
    },
    [index, values.variants, setValue, handleUpdateVariant]
  );

  return { handleDeleteVariant, handleOnChange };
}
