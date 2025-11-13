import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import Pagination from "components/pagination";
import EmptyView from "./components/empty-view";
import ProductFilterCard from "./components/product-filters";
import TopFilterAction from "./components/top-filter-action";
import ProductsGridView from "./components/products-grid-view";
import ProductsListView from "./components/products-list-view";

import type { Product } from "./types";

interface Props {
  products: Product[];
  pageSize: number;
  productsCount: number;
  isListView?: boolean;
}

const FILTER_ACTION_AREA = <ProductFilterCard />;

export function ProductsPageView({
  products,
  productsCount,
  pageSize,
  isListView
}: Props) {
  return (
    <div className="pt-2 pb-4">
      <Container>
        <TopFilterAction productsCount={productsCount}>
          {FILTER_ACTION_AREA}
        </TopFilterAction>

        <Grid container spacing={4}>
          <Grid size={{ xl: 2.5, md: 3, xs: 12 }} display={{ md: "block", xs: "none" }}>
            {FILTER_ACTION_AREA}
          </Grid>

          <Grid size={{ xl: 9.5, md: 9, xs: 12 }}>
            {productsCount > 0 ? (
              isListView ? (
                <ProductsListView products={products} />
              ) : (
                <ProductsGridView products={products} />
              )
            ) : (
              <EmptyView />
            )}

            {productsCount > 0 && (
              <Pagination pageCount={Math.ceil(productsCount / pageSize)} />
            )}
          </Grid>
        </Grid>
      </Container>
    </div>
  );
}
