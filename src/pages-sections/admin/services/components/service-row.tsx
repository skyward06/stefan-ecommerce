import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";

import useServiceRow from "../hooks/use-service-row";
import { StyledTableRow, StyledTableCell, StyledIconButton } from "../../styles";

interface Props {
  id: string;
  no: number;
  title: string;
  description: string;
  icon: string | null;
}

export default function ServiceRow({ title, description, no, icon, id }: Props) {
  const { handleDeleteService } = useServiceRow(id);

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">{no}</StyledTableCell>

      <StyledTableCell align="left">{title}</StyledTableCell>

      <StyledTableCell align="left">
        {icon ? <Avatar alt={title} src={icon} variant="square" /> : "N/A"}
      </StyledTableCell>

      <StyledTableCell align="left">{description}</StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/services/${id}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteService}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
