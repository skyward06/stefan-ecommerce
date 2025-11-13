import Container from "@mui/material/Container";
import FlexBox from "components/flex-box/flex-box";

import Sidebar from "../shared/sidebar";
import ProductGridList from "../shared/product-grid";

import { getCollection } from "services/collection";
import { getBrandsByCategory } from "services/brands";

import { BRAND_KEYS, COLLECTION_KEYS } from "utils/constants";

export default async function Section13() {
  const [collection, brands] = await Promise.all([
    getCollection(COLLECTION_KEYS.opticsWatch),
    getBrandsByCategory(BRAND_KEYS.glass),
  ]);

  return (
    <Container className="mb-5">
      <FlexBox gap="1.75rem">
        {brands.length > 0 && <Sidebar brands={brands} />}

        {collection && (
          <ProductGridList
            heading={collection.name}
            products={collection.products}
          />
        )}
      </FlexBox>
    </Container>
  );
}
