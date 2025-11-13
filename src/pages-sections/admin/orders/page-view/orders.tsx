"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import OrderRow from "../order-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";
import { OrderListItem } from "../types";

const tableHeading: TableColDef[] = [
  { id: "id", label: "ID", align: "left" },
  { id: "orderId", label: "Order ID", align: "left" },
  { id: "items", label: "Items", align: "left" },
  { id: "amount", label: "Amount", align: "left" },
  { id: "createdAt", label: "Order Date", align: "left" },
  { id: "paymentStatus", label: "Payment Status", align: "left" },
  { id: "status", label: "Status", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Props {
  orders: OrderListItem[];
  totalPages: number;
}

export function OrdersPageView({ orders, totalPages }: Props) {
  const reshapeOrders = orders.map((order) => ({
    id: order.id,
    status: order.status,
    orderId: order.orderId,
    amount: order.totalAmount,
    items: order.items.length,
    createdAt: order.createdAt,
    paymentStatus: order.payment?.status
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Orders
      </Typography>

      <SearchBar placeholder="Search Order..." />

      <Card>
        <TableContainer sx={{ minWidth: 900 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {reshapeOrders.length > 0 ? (
                reshapeOrders.map((order) => <OrderRow item={order} key={order.id} />)
              ) : (
                <TableDataNotFound />
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <Pagination pageCount={totalPages} sx={{ mb: 4 }} />
      </Card>
    </div>
  );
}
