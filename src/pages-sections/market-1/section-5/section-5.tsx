import Link from "next/link";

import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";

import NewArrival from "icons/NewArrival";
import HoverBox from "components/HoverBox";
import LazyImage from "components/LazyImage";
import { SectionCreator } from "components/section-header";

import { currency } from "lib/helpers";
import { COLLECTION_KEYS } from "utils/constants";
import { getCollection } from "services/collection";

export default async function Section5() {
  const collection = await getCollection(COLLECTION_KEYS.newArrivals);
  if (!collection || collection.products.length === 0) return null;

  return (
    <SectionCreator icon={<NewArrival />} title={collection.name}>
      <Card className="p-1">
        <Grid container spacing={3}>
          {collection.products.map(({ id, name, price, images, slug, salePrice }) => (
            <Grid size={{ lg: 2, md: 3, sm: 4, xs: 6 }} key={id}>
              <Link href={`/products/${slug}`}>
                <HoverBox bgcolor="grey.100" borderRadius={2} mb={1}>
                  <LazyImage width={180} height={180} alt={name} src={images[0]} />
                </HoverBox>

                <Typography noWrap variant="body1" sx={{ mb: 0.5, fontWeight: 500 }}>
                  {name}
                </Typography>

                <Typography variant="h6" color="primary">
                  {currency(salePrice || price)}
                </Typography>
              </Link>
            </Grid>
          ))}
        </Grid>
      </Card>
    </SectionCreator>
  );
}
