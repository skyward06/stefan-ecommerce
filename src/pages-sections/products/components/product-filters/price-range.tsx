"use client";

import { Fragment, SyntheticEvent, useCallback, useState } from "react";
import { usePathname, useSearchParams, useRouter } from "next/navigation";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Slider from "@mui/material/Slider";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

const MIN_PRICE = 0;
const MAX_PRICE = 1000;

export default function PriceRange() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [priceRange, setPriceRange] = useState<number[]>([
    Number(searchParams.get("minPrice")) || MIN_PRICE,
    Number(searchParams.get("maxPrice")) || MAX_PRICE
  ]);

  const updateUrl = useCallback(
    (min: number, max: number) => {
      const params = new URLSearchParams(searchParams);

      if (min > MIN_PRICE) params.set("minPrice", min.toString());
      else params.delete("minPrice");

      if (max < MAX_PRICE) params.set("maxPrice", max.toString());
      else params.delete("maxPrice");

      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, searchParams, router]
  );

  const handleSliderChange = (_event: Event, newValue: number | number[]) => {
    setPriceRange(newValue as number[]);
  };

  const handleSliderChangeCommitted = (
    _event: Event | SyntheticEvent<Element, Event>,
    newValue: number | number[]
  ) => {
    const [min, max] = newValue as number[];
    updateUrl(min, max);
  };

  const handleInputChange =
    (type: "min" | "max") => (event: React.ChangeEvent<HTMLInputElement>) => {
      const value = Number(event.target.value);
      const [min, max] = priceRange;

      if (type === "min") {
        const newMin = value < 0 ? 0 : value;
        setPriceRange([newMin, max]);
        updateUrl(newMin, max);
      } else {
        const newMax = value < min ? min : value;
        setPriceRange([min, newMax]);
        updateUrl(min, newMax);
      }
    };

  return (
    <Fragment>
      <Typography variant="h6" mb={2}>
        Price
      </Typography>

      <Box px={1} mb={2}>
        <Slider
          size="small"
          valueLabelDisplay="auto"
          max={MAX_PRICE}
          min={MIN_PRICE}
          value={priceRange}
          onChange={handleSliderChange}
          onChangeCommitted={handleSliderChangeCommitted}
        />
      </Box>

      <Box display="flex" gap={2}>
        <TextField
          label="Min"
          size="small"
          type="number"
          value={priceRange[0]}
          onChange={handleInputChange("min")}
          slotProps={{ htmlInput: { min: MIN_PRICE } }}
        />

        <TextField
          label="Max"
          size="small"
          type="number"
          value={priceRange[1]}
          onChange={handleInputChange("max")}
          slotProps={{ htmlInput: { min: MIN_PRICE } }}
        />
      </Box>

      <Divider sx={{ my: 3 }} />
    </Fragment>
  );
}
