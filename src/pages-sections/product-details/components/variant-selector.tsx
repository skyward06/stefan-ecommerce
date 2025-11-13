"use client";

import { useMemo } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import capitalize from "lodash/capitalize";

import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";

import { Attribute, AttributeValue, Variant } from "../types";

interface Props {
  variants: Variant[];
  attributes: Attribute[];
  attributeValueIDs: string[];
}

export default function VariantSelector({
  variants,
  attributes,
  attributeValueIDs
}: Props) {
  const options = useMemo(() => {
    const attributeValueIds = new Set(attributeValueIDs);

    return attributes.map((attr) => ({
      name: attr.name,
      values: attr.values.filter((value) => attributeValueIds.has(value.id))
    }));
  }, [attributes, attributeValueIDs]);

  const combinations = useMemo(() => {
    return variants.map((variant) => {
      const attributeValueMap = new Map(
        variant.attributeValues.map((val) => [val.attributeId, val.value.toLowerCase()])
      );

      const selectedOptions = variant.attributes.reduce(
        (prev, curr) => ({
          ...prev,
          [curr.name.toLowerCase()]: attributeValueMap.get(curr.id) || ""
        }),
        {}
      );

      return {
        id: variant.id,
        availableForSale: variant.quantity > 0,
        ...selectedOptions
      };
    });
  }, [variants]);

  if (!variants?.length) return null;

  return options.map((option) => {
    return (
      <div key={option.name} className="mb-1">
        <Typography variant="h6" sx={{ mb: 1 }}>
          {option.name}
        </Typography>

        {option.values.map((item) => (
          <OptionChip
            key={item.id}
            item={item}
            option={option}
            options={options}
            combinations={combinations}
          />
        ))}
      </div>
    );
  });
}

interface OptionChipProps {
  item: AttributeValue;
  option: { name: string; values: AttributeValue[] };
  options: { name: string; values: AttributeValue[] }[];
  combinations: { id: string; availableForSale: boolean }[];
}

function OptionChip({ item, option, options, combinations }: OptionChipProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const optionNameLowerCase = option.name.toLowerCase();
  const optionValueLowerCase = item.value.toLowerCase();

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const optionSearchParams = new URLSearchParams(searchParams.toString());

  optionSearchParams.set(optionNameLowerCase, optionValueLowerCase);

  const filtered = useMemo(() => {
    return Array.from(optionSearchParams.entries()).filter(([key, value]) =>
      options.find(
        (option) =>
          option.name.toLowerCase() === key &&
          option.values.find((item) => item.value.toLowerCase() === value)
      )
    );
  }, [optionSearchParams, options]);

  const isAvailableForSale = useMemo(() => {
    return combinations.some((combination) =>
      filtered.every(
        ([key, value]) =>
          combination[key as keyof typeof combination] === value &&
          combination.availableForSale
      )
    );
  }, [combinations, filtered]);

  const isActive = searchParams.get(optionNameLowerCase) === optionValueLowerCase;

  const CHIP = (
    <Chip
      key={item.id}
      label={capitalize(item.value)}
      disabled={!isAvailableForSale}
      variant={isActive ? "filled" : "outlined"}
      sx={{ borderRadius: "4px", mr: 1, cursor: "pointer" }}
      title={`${option.name} ${item.value}${!isAvailableForSale ? " (Out of Stock)" : ""}`}
    />
  );

  // When the variant is not available for sale, we don't want to show the link
  if (!isAvailableForSale) return CHIP;

  return (
    <Link scroll={false} href={`${pathname}?${optionSearchParams}`}>
      {CHIP}
    </Link>
  );
}
