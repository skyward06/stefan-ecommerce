import { Fragment } from "react";
import Stack from "@mui/material/Stack";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import AttributeItem from "./attribute-item";
import { getAttributesOrderByAsc } from "services/attributes";

export default async function Attributes() {
  const attributes = await getAttributesOrderByAsc();
  if (!attributes?.length) return null;

  return (
    <Fragment>
      {attributes.map((attr) => (
        <Fragment key={attr.id}>
          <Typography variant="h6" mb={2}>
            {attr.name}
          </Typography>

          <Stack direction="row" rowGap={1} columnGap={1} flexWrap="wrap">
            {attr.values.map(({ value, id }) => (
              <AttributeItem key={id} attribute={attr.slug} name={value} slug={value} />
            ))}
          </Stack>

          <Divider sx={{ my: 3 }} />
        </Fragment>
      ))}
    </Fragment>
  );
}
