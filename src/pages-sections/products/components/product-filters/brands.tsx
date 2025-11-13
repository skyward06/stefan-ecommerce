import { Fragment } from "react";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import BrandGroup from "./brand-group";
import { getBrandsGroupByCategory } from "services/categories";

export default async function Brands() {
  const brandsGroupByCategory = await getBrandsGroupByCategory();

  if (!brandsGroupByCategory?.length) return null;

  return (
    <Fragment>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Brands
      </Typography>

      {brandsGroupByCategory.map((group) => (
        <BrandGroup key={group.id} brandGroup={group} />
      ))}

      <Divider sx={{ my: 3 }} />
    </Fragment>
  );
}
