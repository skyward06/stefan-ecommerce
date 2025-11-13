import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";

import FlexBox from "components/flex-box/flex-box";
import { currency } from "lib/helpers";
import { OrderItem } from "./types";

export default function OrderedProduct({ item }: { item: OrderItem }) {
  const { price, quantity, product, variant } = item;

  return (
    <Box my={2} gap={2} display="grid" gridTemplateColumns={{ md: "1fr 1fr", xs: "1fr" }}>
      <FlexBox flexShrink={0} gap={1.5} alignItems="center">
        <Avatar
          alt={product.name}
          src={product.images[0]}
          sx={{ height: 64, width: 64, borderRadius: 2 }}
        />

        <div>
          <Typography variant="h6" sx={{ mb: 1 }}>
            {product.name}
          </Typography>

          <Typography variant="body1" color="grey.600">
            {currency(price)} x {quantity}
          </Typography>
        </div>
      </FlexBox>

      {variant && (
        <Typography variant="body1" color="grey.600">
          Product properties: {variant?.name}
        </Typography>
      )}
    </Box>
  );
}
