"use client";

import { format } from "date-fns/format";
import Card from "@mui/material/Card";
import InfoItem from "./info-item";
import ReviewDialog from "./review-dialog";
import useOrderedItem from "./use-ordered-item";
import OrderedProductItem from "./ordered-product-item";
import { FlexBetween } from "components/flex-box";
import { OrderItem } from "../types";

interface Props {
  id: string;
  createdAt: Date;
  deliverAt?: Date;
  items: OrderItem[];
}

export default function OrderedProducts({ id, createdAt, items, deliverAt }: Props) {
  const {
    loading,
    error,
    openModal,
    handleCloseModal,
    handleSubmitReview,
    handleOpenModal
  } = useOrderedItem();

  return (
    <Card sx={{ p: 0, mb: "30px" }}>
      <FlexBetween px={3} py={2} flexWrap="wrap" bgcolor="grey.200">
        <InfoItem title="Order ID:" value={id} />
        <InfoItem
          title="Placed on:"
          value={format(new Date(createdAt), "dd MMM, yyyy")}
        />
        {deliverAt && (
          <InfoItem
            title="Delivered on:"
            value={format(new Date(deliverAt), "dd MMM, yyyy")}
          />
        )}
      </FlexBetween>

      {items.map((item) => (
        <OrderedProductItem
          key={item.id}
          item={item}
          loading={loading}
          handleOpenModal={handleOpenModal}
        />
      ))}

      {openModal && (
        <ReviewDialog
          error={error}
          openModal={openModal}
          handleCloseModal={handleCloseModal}
          handleSubmitReview={handleSubmitReview}
        />
      )}
    </Card>
  );
}
