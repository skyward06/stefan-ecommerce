import Card from "@mui/material/Card";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import FlexBetween from "components/flex-box/flex-between";
import { DeliveryAddress } from "./types";

const style = {
  span: {
    fontWeight: 600,
    color: "primary.main"
  }
};

interface Props {
  orderStatus: string;
  paymentMethod: string;
  transactionId: string;
  deliveryAddress: DeliveryAddress;
}

export default function ShippingAddress({
  orderStatus,
  paymentMethod,
  transactionId,
  deliveryAddress
}: Props) {
  return (
    <Card className="p-2">
      <div className="mb-1">
        <FlexBetween>
          <Typography variant="body1">Order Status</Typography>

          <Chip
            size="small"
            label={orderStatus}
            color={orderStatus === "DELIVERED" ? "success" : "error"}
          />
        </FlexBetween>

        <Typography variant="body1" sx={style}>
          Payment method: <span>{paymentMethod.toUpperCase() ?? "N/A"}</span>
        </Typography>

        <Typography variant="body1" sx={style}>
          Transaction ID: <span>{transactionId ?? "N/A"}</span>
        </Typography>
      </div>

      <Typography variant="body1" sx={style}>
        <span>{deliveryAddress.name}</span> <br />
        {deliveryAddress.phone} <br />
        {deliveryAddress.addressLine}, {deliveryAddress.city.name} <br />
        {deliveryAddress.state.name}, {deliveryAddress.country.name}
      </Typography>
    </Card>
  );
}
