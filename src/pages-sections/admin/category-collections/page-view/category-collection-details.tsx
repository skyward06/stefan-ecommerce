import { notFound } from "next/navigation";
import Typography from "@mui/material/Typography";

import CategoryCollectionForm from "../category-collection-form";
import { getCategoryCollection, getCategories } from "../api";

export async function CategoryCollectionDetailsPageView({ slug }: { slug: string }) {
  const [collection, categories] = await Promise.all([
    getCategoryCollection(slug),
    getCategories()
  ]);

  if (!collection) notFound();

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Category Collection
      </Typography>

      <CategoryCollectionForm collection={collection} categories={categories} />
    </div>
  );
}
