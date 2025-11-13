import Link from "next/link";
import { useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { format } from "date-fns/format";
import Chip from "@mui/material/Chip";
import Delete from "@mui/icons-material/Delete";
import RemoveRedEye from "@mui/icons-material/RemoveRedEye";

import useToast from "hooks/useToast";
import { currency } from "lib/helpers";
import { StyledIconButton, StyledTableCell, StyledTableRow } from "../styles";
import { deleteOrder } from "services/orders";

interface Item {
  id: string;
  items: number;
  status: string;
  amount: number;
  createdAt: Date;
  orderId: string;
  paymentStatus?: string;
}

export default function OrderRow({ item }: { item: Item }) {
  const { amount, id, paymentStatus, status, items, createdAt, orderId } = item;

  const router = useRouter();
  const pathname = usePathname();
  const { successToast, errorToast } = useToast();

  const orderDetailsUrl = pathname.includes("/admin/orders")
    ? `/admin/orders/${id}`
    : `/vendor/orders/${id}`;

  const handleDelete = useCallback(async () => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    try {
      await deleteOrder(id);
      successToast("Order deleted successfully!");
      router.refresh();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "An unknown error occurred";
      errorToast(errorMessage);
    }
  }, [id, successToast, router, errorToast]);

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">#{id}</StyledTableCell>
      <StyledTableCell align="left">{orderId}</StyledTableCell>
      <StyledTableCell align="left">{items}</StyledTableCell>
      <StyledTableCell align="left">{currency(amount)}</StyledTableCell>
      <StyledTableCell align="left">
        {format(new Date(createdAt), "dd MMM yyyy")}
      </StyledTableCell>

      <StyledTableCell align="left">
        <Chip
          size="small"
          label={paymentStatus || "N/A"}
          color={paymentStatus === "PAID" ? "success" : "error"}
        />
      </StyledTableCell>

      <StyledTableCell align="left">
        <Chip
          size="small"
          label={status}
          color={
            status === "DELIVERED" ? "success" : status === "CANCELLED" ? "error" : "info"
          }
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={orderDetailsUrl}>
          <StyledIconButton>
            <RemoveRedEye />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDelete}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
