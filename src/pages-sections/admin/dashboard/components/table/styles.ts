"use client";

import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import { styled } from "@mui/material/styles";

// STYLED COMPONENTS
export const StyledTableHeadCell = styled(TableCell)(({ theme }) => ({
  fontWeight: 600,
  padding: "12px 16px",
  color: theme.palette.grey[900],
  ":first-of-type": { paddingLeft: 24 },
}));

export const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontSize: 13,
  paddingTop: 16,
  fontWeight: 600,
  paddingBottom: 16,
  color: theme.palette.grey[600],
  borderBottom: `1px solid ${theme.palette.grey[300]}`,
  ":first-of-type": { paddingLeft: 24 },
}));

export const StatusWrapper = styled("div", {
  shouldForwardProp: (prop) => prop !== "payment",
})<{ payment: number }>(({ theme, payment }) => ({
  gap: 8,
  borderRadius: "8px",
  padding: "3px 12px",
  alignItems: "center",
  display: "inline-flex",
  color: payment ? theme.palette.error.main : theme.palette.success.main,
  backgroundColor: payment
    ? theme.palette.error[100]
    : theme.palette.success[100],
}));

export const StyledTableRow = styled(TableRow)({
  ":last-child .MuiTableCell-root": { border: 0 },
});

export const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.palette.grey[200],
}));
