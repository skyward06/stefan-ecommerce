"use client";

import { useRouter } from "next/navigation";
import { ChangeEvent, useCallback, useState } from "react";
import { format } from "date-fns/format";
import MenuItem from "@mui/material/MenuItem";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown";

import useToast from "hooks/useToast";
import FlexBetween from "components/flex-box/flex-between";
import { updateOrderById } from "services/orders";

const style = {
  span: {
    color: "grey.600"
  }
};

interface Props {
  id: string;
  status: string;
  createdAt: Date;
  paymentStatus: string;
}

export default function OrderActions({ id, createdAt, status, paymentStatus }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [statusValue, setStatusValue] = useState(status);

  const handleChange = useCallback(
    async (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = e.target.value;

      try {
        setStatusValue(value);
        await updateOrderById(id, { status: value });
        successToast("Order updated successfully");
        router.refresh();
      } catch (error) {
        setStatusValue(status);
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [id, status, successToast, router, errorToast]
  );

  return (
    <div>
      <FlexBetween flexWrap="wrap" columnGap={4} rowGap={1} mb={3}>
        <Typography variant="body1" sx={style}>
          <span>Order ID:</span> {id}
        </Typography>

        <Typography variant="body1" sx={style}>
          <span>Placed on:</span> {format(new Date(createdAt), "hh:mm a, dd MMM, yyyy ")}
        </Typography>

        <Typography variant="body1" sx={style}>
          <span>Payment Status:</span> {paymentStatus}
        </Typography>
      </FlexBetween>

      <TextField
        select
        fullWidth
        color="info"
        size="medium"
        label="Order Status"
        value={statusValue}
        onChange={handleChange}
        slotProps={{
          select: {
            IconComponent: () => <KeyboardArrowDown sx={{ color: "grey.600", mr: 1 }} />
          }
        }}
      >
        <MenuItem value="PENDING">Pending</MenuItem>
        <MenuItem value="COMPLETE">Complete</MenuItem>
        <MenuItem value="PROCESSING">Processing</MenuItem>
        <MenuItem value="SHIPPED">Shipped</MenuItem>
        <MenuItem value="OUT_FOR_DELIVERY">Out for Delivery</MenuItem>
        <MenuItem value="DELIVERED">Delivered</MenuItem>
        <MenuItem value="CANCELLED">Cancelled</MenuItem>
        <MenuItem value="RETURNED">Returned</MenuItem>
        <MenuItem value="REFUNDED">Refunded</MenuItem>
      </TextField>
    </div>
  );
}
