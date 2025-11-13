"use client";

import { Fragment, useCallback } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import FormControlLabel from "@mui/material/FormControlLabel";
import Typography from "@mui/material/Typography";
import Checkbox from "@mui/material/Checkbox";
import Rating from "@mui/material/Rating";

export default function Ratings() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const selectedRating = Number(searchParams.get("rating"));

  const handleRatingChange = useCallback(
    (rating: number) => {
      const params = new URLSearchParams(searchParams);
      const currentRating = params.get("rating");

      if (currentRating === rating.toString()) {
        params.delete("rating");
      } else {
        params.set("rating", rating.toString());
      }

      router.push(`${pathname}?${params.toString()}`);
    },
    [pathname, router, searchParams]
  );

  return (
    <Fragment>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Ratings
      </Typography>

      {[5, 4, 3, 2, 1].map((rating) => (
        <FormControlLabel
          key={rating}
          sx={{ display: "flex" }}
          label={
            <Rating
              readOnly
              size="small"
              color="warn"
              value={rating}
              aria-label={`${rating} stars`}
            />
          }
          control={
            <Checkbox
              size="small"
              color="secondary"
              checked={selectedRating === rating}
              onChange={() => handleRatingChange(rating)}
              aria-label={`Filter by ${rating} stars and up`}
            />
          }
        />
      ))}
    </Fragment>
  );
}
