import Typography from "@mui/material/Typography";
import BrandForm from "../brand-form";
import { getCategories } from "services/categories";

export async function CreateBrandPageView() {
  const categories = await getCategories();

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create New Brand
      </Typography>

      <BrandForm categories={categories} />
    </div>
  );
}
