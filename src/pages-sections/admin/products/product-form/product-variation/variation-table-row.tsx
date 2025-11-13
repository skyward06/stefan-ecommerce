import TableRow from "@mui/material/TableRow";
import IconButton from "@mui/material/IconButton";
import Delete from "@mui/icons-material/Delete";

import { TextField } from "components/form-hook";
import { useVariationTableRow } from "./use-variation-table-row";
import { StyledTableCell } from "./styles";

export function VariationTableRow({ index }: { index: number }) {
  const { handleDeleteVariant, handleOnChange } = useVariationTableRow(index);

  return (
    <TableRow>
      <StyledTableCell>
        <TextField
          disabled
          color="info"
          size="small"
          placeholder="XL/Red"
          name={`variants.${index}.name`}
        />
      </StyledTableCell>

      <StyledTableCell>
        <TextField
          color="info"
          size="small"
          placeholder="123456"
          name={`variants.${index}.sku`}
          onChange={(e) => handleOnChange("sku", e.target.value)}
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <TextField
          color="info"
          size="small"
          type="number"
          placeholder="120"
          name={`variants.${index}.price`}
          onChange={(e) => handleOnChange("price", e.target.value)}
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <TextField
          color="info"
          size="small"
          type="number"
          placeholder="10"
          name={`variants.${index}.quantity`}
          onChange={(e) => handleOnChange("quantity", e.target.value)}
        />
      </StyledTableCell>

      <StyledTableCell align="right">
        <IconButton onClick={handleDeleteVariant}>
          <Delete color="error" fontSize="small" />
        </IconButton>
      </StyledTableCell>
    </TableRow>
  );
}
