"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";
import Chip from "@mui/material/Chip";

interface AttributeItemProps {
  name: string;
  slug: string;
  attribute: string;
}

export default function AttributeItem({ name, slug, attribute }: AttributeItemProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selected = useMemo(() => {
    const value = searchParams.get(attribute);
    return value ? value.split(",") : [];
  }, [searchParams, attribute]);

  const isActive = selected.includes(slug);

  const handleClick = useCallback(() => {
    const params = new URLSearchParams(searchParams);
    let values = params.get(attribute)?.split(",").filter(Boolean) || [];

    if (isActive) {
      values = values.filter((v) => v !== slug);
    } else {
      values.push(slug);
    }

    if (values.length) {
      params.set(attribute, values.join(","));
    } else {
      params.delete(attribute);
    }

    router.push(`${pathname}?${params.toString()}`);
  }, [searchParams, attribute, slug, router, pathname, isActive]);

  return (
    <Chip
      size="small"
      label={name.toUpperCase()}
      onClick={handleClick}
      color={isActive ? "primary" : "default"}
      onDelete={isActive ? handleClick : undefined}
    />
  );
}
