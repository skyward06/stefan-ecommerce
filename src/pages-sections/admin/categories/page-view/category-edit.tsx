import { notFound } from "next/navigation";
import Typography from "@mui/material/Typography";

import CategoryForm from "../category-form";
import { getCategories, getCategory } from "../api";

export async function EditCategoryPageView({ slug }: { slug: string }) {
  const [category, categories] = await Promise.all([
    getCategory(slug),
    getCategories(slug)
  ]);

  if (!category || !category.id) {
    return notFound();
  }

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Category
      </Typography>

      <CategoryForm category={category} categories={categories} />
    </div>
  );
}
