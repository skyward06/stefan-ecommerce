import { notFound } from "next/navigation";
import Typography from "@mui/material/Typography";

import BrandForm from "../brand-form";
import { getCategories, getBrand } from "../api";
import type Brand from "models/Brand.model";

export async function EditBrandPageView({ slug }: { slug: string }) {
  const [brand, categories] = await Promise.all([getBrand(slug), getCategories()]);

  if (!brand) {
    return notFound();
  }

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Brand
      </Typography>

      <BrandForm brand={brand as Brand} categories={categories} />
    </div>
  );
}
