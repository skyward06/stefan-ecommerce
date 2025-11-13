import { Fragment, Suspense } from "react";
import Section1 from "../section-1";
import Section2 from "../section-2";
import Section3 from "../section-3";
import Section4 from "../section-4";
import Section5 from "../section-5";
import Section6 from "../section-6";
import Section8 from "../section-8";

export function GadgetOnePageView() {
  return (
    <Fragment>
      {/* PRODUCT PROMOTIONS AREA */}
      <Section1 />

      {/* FEATURED CATEGORIES AREA */}
      <Suspense>
        <Section2 />
      </Suspense>

      {/* DISCOUNT BANNER AREA */}
      <Section3 />

      {/* MOST VIEWED PRODUCTS AREA */}
      <Suspense>
        <Section4 />
      </Suspense>

      {/* PROMOTION PRODUCTS */}
      <Suspense>
        <Section5 />
      </Suspense>

      {/* BEST SELLING PRODUCTS AREA */}
      <Suspense>
        <Section8 />
      </Suspense>

      {/* YOUTUBE BANNER AREA */}
      <Suspense>
        <Section6 />
      </Suspense>
    </Fragment>
  );
}
