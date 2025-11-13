import { notFound } from "next/navigation";
import Typography from "@mui/material/Typography";

import CollectionForm from "../collection-form";
import { getCollection, getProducts } from "../api";

export async function CollectionDetailsPageView({ slug }: { slug: string }) {
  const [collection, products] = await Promise.all([getCollection(slug), getProducts()]);

  if (!collection) notFound();

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Collection
      </Typography>

      <CollectionForm collection={collection} products={products} />
    </div>
  );
}
