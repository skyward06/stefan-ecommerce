import Typography from "@mui/material/Typography";

import CategoryForm from "../category-form";
import { getCategories } from "../api";

export async function CreateCategoryPageView() {
  const categories = await getCategories();

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create Category
      </Typography>

      <CategoryForm categories={categories} />
    </div>
  );
}
