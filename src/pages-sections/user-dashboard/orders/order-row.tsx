import Link from "next/link";
import { format } from "date-fns/format";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import East from "@mui/icons-material/East";

import { TableRow } from "../table-row";
import { currency } from "lib/helpers";
import { Order } from "./types";

const getColor = (status: string) => {
  if (status === "DELIVERED") return "success";
  else if (status === "CANCELLED") return "error";
  else return "secondary";
};

export default function OrderRow({ order }: { order: Order }) {
  const { id, status, createdAt, totalAmount, payment } = order;

  return (
    <Link href={`/dashboard/orders/${id}`}>
      <TableRow sx={{ gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr 1fr" }}>
        <Typography noWrap variant="h5">
          #{id.substring(0, 18)}
        </Typography>

        <Box textAlign="center">
          <Chip size="small" label={status} color={getColor(status)} />
        </Box>

        <Typography variant="body1" textAlign={{ sm: "center", xs: "left" }}>
          {format(new Date(createdAt), "MMM dd, yyyy")}
        </Typography>

        <Typography variant="body1" textAlign="center">
          {currency(totalAmount)}
        </Typography>

        <Box textAlign="center">
          {payment && (
            <Chip
              size="small"
              label={payment.status}
              color={payment.status === "PAID" ? "success" : "error"}
            />
          )}
        </Box>

        <Box justifyContent="end" display={{ sm: "inline-flex", xs: "none" }}>
          <IconButton>
            <East fontSize="small" sx={{ color: "grey.500" }} />
          </IconButton>
        </Box>
      </TableRow>
    </Link>
  );
}
