import { Fragment, Suspense } from "react";

import Section1 from "../section-1";
import Section2 from "../section-2";
import Section4 from "../section-4";
import Section5 from "../section-5";
import Section6 from "../section-6";
import Section7 from "../section-7";
import Section8 from "../section-8";
import Section9 from "../section-9";
import Section10 from "../section-10";
import Section11 from "../section-11";
import Section13 from "../section-13";

export function MarketOnePageView() {
  return (
    <Fragment>
      {/* HERO SLIDER SECTION */}
      <Section1 />

      {/* FLASH DEALS SECTION */}
      <Suspense>
        <Section2 />
      </Suspense>

      {/* TOP RATED PRODUCTS */}
      <Section4 />

      {/* NEW ARRIVAL LIST */}
      <Suspense>
        <Section5 />
      </Suspense>

      {/* CAR LIST */}
      <Suspense>
        <Section6 />
      </Suspense>

      {/* MOBILE PHONES */}
      <Suspense>
        <Section7 />
      </Suspense>

      {/* PROMO BANNERS */}
      <Suspense>
        <Section8 />
      </Suspense>

      {/* OPTICS / WATCH */}
      <Suspense>
        <Section13 />
      </Suspense>

      {/* CATEGORIES */}
      <Suspense>
        <Section9 />
      </Suspense>

      {/* MORE FOR YOU */}
      <Suspense>
        <Section10 />
      </Suspense>

      {/* SERVICE CARDS */}
      <Suspense>
        <Section11 />
      </Suspense>
    </Fragment>
  );
}
