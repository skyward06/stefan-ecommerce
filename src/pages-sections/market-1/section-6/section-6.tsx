import Container from "@mui/material/Container";
import FlexBox from "components/flex-box/flex-box";

import Sidebar from "../shared/sidebar";
import ProductGridList from "../shared/product-grid";
import { BRAND_KEYS, COLLECTION_KEYS } from "utils/constants";

import { getCollection } from "services/collection";
import { getBrandsByCategory } from "services/brands";

export default async function Section6() {
  const [collection, brands] = await Promise.all([
    getCollection(COLLECTION_KEYS.cars),
    getBrandsByCategory(BRAND_KEYS.car)
  ]);

  return (
    <Container className="mb-5">
      <FlexBox gap="1.75rem">
        {brands && <Sidebar brands={brands} />}

        {collection && (
          <ProductGridList heading={collection.name} products={collection.products} />
        )}
      </FlexBox>
    </Container>
  );
}
