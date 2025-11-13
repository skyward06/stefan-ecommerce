import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import { styled } from "@mui/material/styles";
import { TableColDef } from "./types";

const StyledTableHead = styled(TableHead)(({ theme }) => ({
  backgroundColor: theme.palette.grey[200]
}));

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontWeight: 500,
  paddingBlock: "16px",
  color: theme.palette.grey[900]
}));

interface TableHeaderProps {
  heading: TableColDef[];
}

export function TableHeader({ heading }: TableHeaderProps) {
  return (
    <StyledTableHead>
      <TableRow>
        {heading.map((headCell) => (
          <StyledTableCell key={headCell.id} align={headCell.align}>
            {headCell.label}
          </StyledTableCell>
        ))}
      </TableRow>
    </StyledTableHead>
  );
}
