import { Fragment } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import CategoryItem from "./category-item";
import { getCategoriesOrderByAsc } from "services/categories";

export default async function Categories() {
  const categories = await getCategoriesOrderByAsc();
  if (!categories?.length) return null;

  return (
    <Fragment>
      <Typography variant="h6" mb={2}>
        Categories
      </Typography>

      {categories.map(({ name, slug }) => (
        <CategoryItem key={slug} name={name} slug={slug} />
      ))}

      <Divider sx={{ my: 3 }} />
    </Fragment>
  );
}
