"use client";

import { Fragment, useCallback, useMemo, useState, memo } from "react";
import parse from "html-react-parser";
import Tab from "@mui/material/Tab";

import ProductReviews from "./product-review";
import { StyledTabs } from "../styles";
import { Review } from "../types";

const TAB_INDICES = { DESCRIPTION: 0, REVIEWS: 1 };

interface Props {
  reviews: Review[];
  description: string;
}

function ProductTabs({ description, reviews }: Props) {
  const [selectedOption, setSelectedOption] = useState(TAB_INDICES.DESCRIPTION);

  const handleOptionClick = useCallback(
    (_: React.SyntheticEvent, value: number) => setSelectedOption(value),
    []
  );

  const tabContent = useMemo(
    () => ({
      [TAB_INDICES.DESCRIPTION]: <div className="description">{parse(description)}</div>,
      [TAB_INDICES.REVIEWS]: <ProductReviews reviews={reviews} />
    }),
    [description, reviews]
  );

  return (
    <Fragment>
      <StyledTabs
        textColor="primary"
        value={selectedOption}
        indicatorColor="primary"
        onChange={handleOptionClick}
        aria-label="Product information tabs"
      >
        <Tab
          className="inner-tab"
          label="Description"
          id="product-tab-description"
          aria-controls="product-tabpanel-description"
        />

        {reviews.length > 0 && (
          <Tab
            className="inner-tab"
            label={`Review (${reviews.length})`}
            aria-controls="product-tabpanel-reviews"
            id="product-tab-reviews"
          />
        )}
      </StyledTabs>

      <div className="mb-3" role="tabpanel">
        {tabContent[selectedOption]}
      </div>
    </Fragment>
  );
}

export default memo(ProductTabs);
