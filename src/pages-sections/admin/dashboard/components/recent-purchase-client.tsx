"use client";

import Link from "next/link";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";

import DataNotFound from "./not-found";
import DataListTable, { Head } from "./table";
import { StatusWrapper, StyledTableCell, StyledTableRow } from "./table/styles";
import FlexBetween from "components/flex-box/flex-between";
import { currency } from "lib/helpers";

const tableHeading: Head[] = [
  { id: "orderId", label: "Order ID" },
  { id: "items", label: "Items" },
  { id: "payment", label: "Payment" },
  { id: "amount", label: "Amount", align: "center" }
];

interface Order {
  id: string;
  amount: number;
  paymentStatus: string;
  items: number;
}

interface Props {
  orders: Order[];
}

export default function RecentPurchaseClient({ orders }: Props) {
  return (
    <Card>
      <FlexBetween px={3} py={2.5}>
        <Typography variant="h5">Recent Purchases</Typography>

        {orders.length > 0 && (
          <Button
            size="small"
            color="info"
            variant="outlined"
            LinkComponent={Link}
            href="/admin/orders"
          >
            All Orders
          </Button>
        )}
      </FlexBetween>

      {orders.length > 0 ? (
        <DataListTable tableHeading={tableHeading}>
          <TableBody>
            {orders.map(({ id, amount, paymentStatus, items }) => (
              <StyledTableRow key={id}>
                <StyledTableCell align="left">#{id}</StyledTableCell>
                <StyledTableCell align="left">{items}</StyledTableCell>

                <StyledTableCell align="left">
                  <StatusWrapper payment={paymentStatus === "UNPAID" ? 1 : 0}>
                    {paymentStatus}
                  </StatusWrapper>
                </StyledTableCell>

                <StyledTableCell align="center">{currency(amount)}</StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </DataListTable>
      ) : (
        <DataNotFound />
      )}
    </Card>
  );
}
