import Link from "next/link";
import Delete from "@mui/icons-material/Delete";
import RemoveRedEye from "@mui/icons-material/RemoveRedEye";
import useManufacturerRow from "./hooks/use-manufacturer-row";
import { StyledIconButton, StyledTableCell, StyledTableRow } from "../styles";
import Manufacturer from "models/Manufacturer.model";

interface Props {
  no: number;
  manufacturer: Manufacturer;
}

export default function ManufacturerRow({ manufacturer, no }: Props) {
  const { name, email, phone, country, id } = manufacturer;

  const { handleDeleteManufacturer } = useManufacturerRow(id);

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="center">{no}</StyledTableCell>

      <StyledTableCell align="center">{name}</StyledTableCell>
      <StyledTableCell align="center">{email}</StyledTableCell>
      <StyledTableCell align="center">{phone}</StyledTableCell>
      <StyledTableCell align="center">{country}</StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/manufacturers/${id}`}>
          <StyledIconButton>
            <RemoveRedEye />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteManufacturer}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
