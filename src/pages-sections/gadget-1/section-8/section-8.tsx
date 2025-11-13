import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { Carousel } from "components/carousel";
import ProductCard from "components/product-card-2";

import { COLLECTION_KEYS } from "utils/constants";
import { getCollection } from "services/collection";

const TITLE_STYLES = {
  mb: "2rem",
  lineHeight: 1
};

const ARROW_STYLES = {
  top: "40%",
  color: "dark.main",
  backgroundColor: "white"
};

const responsive = [
  { breakpoint: 950, settings: { slidesToShow: 3 } },
  { breakpoint: 650, settings: { slidesToShow: 2 } },
  { breakpoint: 500, settings: { slidesToShow: 1 } }
];

export default async function Section8() {
  const collection = await getCollection(COLLECTION_KEYS.topSalesProducts);
  if (!collection || !collection.products.length) return null;
  const { products, name } = collection;

  return (
    <div className="mt-4">
      <Container>
        <Typography variant="h2" sx={TITLE_STYLES}>
          {name}
        </Typography>

        <Carousel slidesToShow={4} responsive={responsive} arrowStyles={ARROW_STYLES}>
          {products.map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              slug={product.slug}
              title={product.name}
              price={product.price}
              rating={product.rating}
              salePrice={product.salePrice || undefined}
              totalReviews={product._count?.reviews || 0}
              imgUrl={product.images[0]}
            />
          ))}
        </Carousel>
      </Container>
    </div>
  );
}
