import Typography from "@mui/material/Typography";
import CategoryCollectionForm from "../category-collection-form";
import { getCategories } from "../api";

export async function CategoryCollectionCreatePageView() {
  const categories = await getCategories();

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Add New Collection
      </Typography>

      <CategoryCollectionForm categories={categories} />
    </div>
  );
}
