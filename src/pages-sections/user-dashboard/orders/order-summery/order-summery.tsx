import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import OrderSummeryItem from "./order-summery-item";
import FlexBetween from "components/flex-box/flex-between";
import { currency } from "lib/helpers";

import { DeliveryAddress } from "../types";

const commonStyles = {
  span: { fontWeight: 600, color: "primary.main" }
};

interface Props {
  status: string;
  subTotal: number;
  totalAmount: number;
  paymentMethod: string;
  deliveryAddress: DeliveryAddress;
  taxFee?: number;
  shippingRate?: number;
  shippingMethod?: string;
}

export default function OrderSummery({
  status,
  subTotal,
  shippingMethod,
  shippingRate,
  totalAmount,
  paymentMethod,
  deliveryAddress
}: Props) {
  return (
    <Grid container spacing={3}>
      {/* SHIPMENT ADDRESS SECTION */}
      <Grid size={{ md: 6, xs: 12 }}>
        <Card className="p-2">
          <div className="mb-1">
            <FlexBetween>
              <Typography variant="body1">Order Status</Typography>

              <Chip
                size="small"
                label={status}
                color={status === "DELIVERED" ? "success" : "error"}
              />
            </FlexBetween>

            <Typography variant="body1" sx={commonStyles}>
              Payment method <span>{paymentMethod ?? "N/A"}</span>
            </Typography>
          </div>

          <Typography variant="body1" sx={commonStyles}>
            <span>{deliveryAddress.name}</span> <br />
            {deliveryAddress.phone} <br />
            {deliveryAddress.addressLine}, {deliveryAddress.city.name},
            <br />
            {deliveryAddress.state.name}, {deliveryAddress.country.name}
          </Typography>
        </Card>
      </Grid>

      {/* TOTAL SUMMERY SECTION */}
      <Grid size={{ md: 6, xs: 12 }}>
        <Card className="p-2">
          <Typography variant="h5" sx={{ mb: 2 }}>
            Total Summary
          </Typography>

          <OrderSummeryItem title="Subtotal:" value={currency(subTotal)} />
          <OrderSummeryItem
            title={`Shipping: (${shippingMethod})`}
            value={currency(shippingRate ?? 0)}
          />
          <OrderSummeryItem title="Discount:" value={currency(0)} />

          <Divider className="mb-1" />

          <FlexBetween mt={2}>
            <Typography variant="h6">Total</Typography>
            <Typography variant="h6">{currency(totalAmount)}</Typography>
          </FlexBetween>
        </Card>
      </Grid>
    </Grid>
  );
}
