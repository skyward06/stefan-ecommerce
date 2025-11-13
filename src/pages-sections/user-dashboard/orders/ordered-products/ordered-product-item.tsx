import { useSession } from "next-auth/react";
import Avatar from "@mui/material/Avatar";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

import { FlexBetween, FlexBox } from "components/flex-box";
import { currency } from "lib/helpers";
import { OrderItem } from "../types";

interface Props {
  item: OrderItem;
  loading: boolean;
  handleOpenModal: (productId: string) => void;
}

export default function OrderedProductItem({ item, loading, handleOpenModal }: Props) {
  const { id, product, variant, price, quantity, productId } = item;

  const { data: session } = useSession();
  const isReviewed = product.reviews.find(
    (review) => review.userId === session?.user?.id
  );

  return (
    <FlexBetween px={2} py={1} flexWrap="wrap" key={id}>
      <FlexBox gap={2.5} alignItems="center">
        <Avatar
          alt={product.name}
          src={product.images[0]}
          sx={{ height: 64, width: 64 }}
        />

        <div>
          <Typography variant="h6">{product.name}</Typography>
          <Typography variant="body1" color="grey.600">
            {currency(price)} x {quantity}
          </Typography>
        </div>
      </FlexBox>

      {variant && (
        <Typography variant="body1" color="grey.600" noWrap>
          Product properties: {variant.name}
        </Typography>
      )}

      {isReviewed ? (
        <p>You have already reviewed this product</p>
      ) : (
        <Button
          variant="text"
          color="primary"
          loading={loading}
          onClick={() => handleOpenModal(productId)}
        >
          Write a Review
        </Button>
      )}
    </FlexBetween>
  );
}
