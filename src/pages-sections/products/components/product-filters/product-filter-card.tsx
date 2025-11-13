import { Fragment, Suspense } from "react";

import Brands from "./brands";
import Ratings from "./ratings";
import Categories from "./categories";
import Attributes from "./attributes";
import PriceRange from "./price-range";
import ClearButton from "./clear-button";

export default function ProductFilterCard() {
  return (
    <Fragment>
      <Suspense>
        <Categories />
      </Suspense>

      <Suspense>
        <Brands />
      </Suspense>

      <Suspense>
        <Attributes />
      </Suspense>

      <PriceRange />

      <Ratings />

      <ClearButton />
    </Fragment>
  );
}
