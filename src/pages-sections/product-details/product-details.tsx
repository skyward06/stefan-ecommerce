import Link from "next/link";
import { Suspense } from "react";
import Grid from "@mui/material/Grid";
import Rating from "@mui/material/Rating";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import ProductTabs from "./components/product-tabs";
import ImageGallery from "./components/image-gallery";
import AddToCartButton from "./components/add-to-cart";
import VariantSelector from "./components/variant-selector";
import RelatedProducts from "./components/related-products";

import { currency } from "lib/helpers";
import { StyledRoot } from "./styles";
import { Product } from "./types";

export function ProductDetailsPageView({ product }: { product: Product }) {
  const {
    id,
    name,
    shop,
    brand,
    price,
    rating,
    reviews,
    quantity,
    variants,
    salePrice,
    images,
    attributes,
    categoryId,
    attributeIDs,
    attributeValueIDs
  } = product;

  return (
    <Container className="pt-2 pb-2">
      <StyledRoot>
        <Grid container spacing={3} justifyContent="space-around">
          {/* <Grid size={12}>
            <Breadcrumbs categoryId={categoryId} />
          </Grid> */}

          <Grid size={{ lg: 5, md: 7, xs: 12 }}>
            <ImageGallery name={name} images={images} />
          </Grid>

          <Grid size={{ lg: 6, md: 5, xs: 12 }}>
            <Typography variant="h1" sx={{ mb: 1 }}>
              {name}
            </Typography>

            {brand && (
              <p className="brand">
                Brand: <strong>{brand.name}</strong>
              </p>
            )}

            <div className="rating">
              <Rating readOnly color="warn" value={rating} />
              <Typography variant="h6">({reviews.length})</Typography>
            </div>

            {/* PRODUCT VARIANTS */}
            <VariantSelector
              variants={variants}
              attributes={attributes}
              attributeValueIDs={attributeValueIDs}
            />

            {/* PRICE & STOCK */}
            <div className="price">
              <Typography
                variant="h1"
                sx={{ color: "primary.main", mb: 0.5, lineHeight: 1 }}
              >
                {salePrice ? (
                  <>
                    {currency(salePrice)}
                    <del>{currency(price)}</del>
                  </>
                ) : (
                  currency(price)
                )}
              </Typography>

              {quantity > 0 ? (
                <p>Stock Available</p>
              ) : (
                <p className="error">Out of Stock</p>
              )}
            </div>

            <AddToCartButton
              id={id}
              quantity={quantity}
              variants={variants}
              attributeIDs={attributeIDs}
              price={salePrice ? salePrice : price}
            />

            {/* SHOP NAME */}
            {shop && (
              <p className="shop">
                Sold By:
                <Link href={`/shops/${shop.slug}`}>
                  <strong>{shop.name}</strong>
                </Link>
              </p>
            )}
          </Grid>
        </Grid>
      </StyledRoot>

      {/* PRODUCT DESCRIPTION AND REVIEW */}
      <ProductTabs description={product.description} reviews={product.reviews} />

      {/* RELATED PRODUCTS */}
      {categoryId && (
        <Suspense fallback={<div>Loading...</div>}>
          <RelatedProducts categoryId={categoryId} />
        </Suspense>
      )}
    </Container>
  );
}
