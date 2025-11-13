import Typography from "@mui/material/Typography";

import CollectionForm from "../collection-form";
import { getProducts } from "../api";

export async function CollectionCreatePageView() {
  const products = await getProducts();

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Add New Collection
      </Typography>

      <CollectionForm products={products} />
    </div>
  );
}
