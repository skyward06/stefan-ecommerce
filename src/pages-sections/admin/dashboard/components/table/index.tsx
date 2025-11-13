import type { PropsWithChildren } from "react";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableContainer from "@mui/material/TableContainer";

import { StyledTableHead, StyledTableHeadCell } from "./styles";

export interface Head {
  id: string;
  label: string;
  align?: "inherit" | "left" | "center" | "right" | "justify";
}

interface Props extends PropsWithChildren {
  tableHeading: Head[];
}

export default function DataListTable({ tableHeading, children }: Props) {
  return (
    <TableContainer>
      <Table>
        <StyledTableHead>
          <TableRow>
            {tableHeading.map(({ id, label, align }) => (
              <StyledTableHeadCell key={id} align={align}>
                {label}
              </StyledTableHeadCell>
            ))}
          </TableRow>
        </StyledTableHead>

        {children}
      </Table>
    </TableContainer>
  );
}
