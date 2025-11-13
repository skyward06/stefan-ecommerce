import Typography from "@mui/material/Typography";
import ProductForm from "../product-form";
import { Product } from "../product-form/types";

import {
  getBrands,
  getAttributes,
  getCategories,
  getProduct,
  getManufacturers
} from "../api";

export async function EditProductPageView({ slug }: { slug: string }) {
  const [brands, product, categories, attributes, manufacturers] = await Promise.all([
    getBrands(),
    getProduct(slug),
    getCategories(),
    getAttributes(),
    getManufacturers()
  ]);

  if (!product) {
    return <div>Product not found</div>;
  }

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Product
      </Typography>

      <ProductForm
        brands={brands}
        product={product as Product}
        attributes={attributes}
        categories={categories}
        manufacturers={manufacturers}
      />
    </div>
  );
}
