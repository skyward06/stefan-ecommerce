import Box from "@mui/material/Box";

import Light from "icons/Light";
import { Carousel } from "components/carousel";
import ProductCard from "components/product-card";
import { SectionCreator } from "components/section-header";

import { COLLECTION_KEYS } from "utils/constants";
import { getCollection } from "services/collection";

const responsive = [
  { breakpoint: 1280, settings: { slidesToShow: 3 } },
  { breakpoint: 960, settings: { slidesToShow: 2 } },
  { breakpoint: 500, settings: { slidesToShow: 1 } }
];

export default async function Section2() {
  const collection = await getCollection(COLLECTION_KEYS.flashDeals);
  if (!collection || collection.products.length === 0) return null;

  return (
    <SectionCreator icon={<Light color="primary" />} title={collection.name}>
      <Carousel responsive={responsive}>
        {collection.products.map((item) => (
          <Box pb={0.6} key={item.id}>
            <ProductCard
              id={item.id}
              slug={item.slug}
              title={item.name}
              price={item.price}
              rating={item.rating}
              imgUrl={item.images[0]}
              salePrice={item.salePrice ?? undefined}
            />
          </Box>
        ))}
      </Carousel>
    </SectionCreator>
  );
}
