import Typography from "@mui/material/Typography";
import ProductForm from "../product-form";
import { getBrands, getCategories, getAttributes, getManufacturers } from "../api";

export async function ProductCreatePageView() {
  const [brands, categories, attributes, manufacturers] = await Promise.all([
    getBrands(),
    getCategories(),
    getAttributes(),
    getManufacturers()
  ]);

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create Product
      </Typography>

      <ProductForm
        brands={brands}
        attributes={attributes}
        categories={categories}
        manufacturers={manufacturers}
      />
    </div>
  );
}
