import Card from "@mui/material/Card";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";

import FlexBetween from "components/flex-box/flex-between";
import { currency } from "lib/helpers";

interface Props {
  total: number;
  subTotal: number;
  discount?: number;
  shippingRate: number;
  shippingMethod: string;
}

export default function TotalSummery({
  total,
  subTotal,
  discount,
  shippingRate,
  shippingMethod
}: Props) {
  return (
    <Card className="p-2">
      <Typography variant="h5" sx={{ mb: 2 }}>
        Total Summary
      </Typography>

      <SummeryItem title="Subtotal:" value={subTotal} />
      <SummeryItem title={`Shipping: (${shippingMethod})`} value={shippingRate || 0} />
      <SummeryItem title="Discount:" value={discount || 0} />

      <Divider sx={{ my: 2 }} />

      <FlexBetween>
        <Typography variant="h6">Total</Typography>
        <Typography variant="h6">{currency(total)}</Typography>
      </FlexBetween>
    </Card>
  );
}

function SummeryItem({ title, value }: { title: string; value: number }) {
  return (
    <FlexBetween mb={1.5}>
      <Typography variant="body1" sx={{ color: "grey.600" }}>
        {title}
      </Typography>

      <Typography variant="h6">{currency(value)}</Typography>
    </FlexBetween>
  );
}
