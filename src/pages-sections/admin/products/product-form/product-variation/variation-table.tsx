import { useFieldArray } from "react-hook-form";
import Grid from "@mui/material/Grid";
import Table from "@mui/material/Table";
import TableRow from "@mui/material/TableRow";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import Button from "@mui/material/Button";

import { VariationTableRow } from "./variation-table-row";
import { useVariationTable } from "./use-variation-table";
import { StyledTableCell } from "./styles";

export function VariationTable() {
  const { fields } = useFieldArray({ name: "variants" });
  const { handleGenerateVariants, haveEmptyAttributesValues, isSubmitting } =
    useVariationTable();

  return (
    <Grid size={12}>
      <Button
        sx={{ mb: 3 }}
        disableElevation
        variant="contained"
        loading={isSubmitting}
        onClick={handleGenerateVariants}
        disabled={haveEmptyAttributesValues}
      >
        Generate Variants
      </Button>

      <Table>
        <TableHead>
          <TableRow>
            <StyledTableCell>Name</StyledTableCell>
            <StyledTableCell>SKU</StyledTableCell>
            <StyledTableCell align="center">Price</StyledTableCell>
            <StyledTableCell align="center">Quantity</StyledTableCell>
            <StyledTableCell align="right">Actions</StyledTableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {fields.map((variant, index) => (
            <VariationTableRow key={variant.id} index={index} />
          ))}
        </TableBody>
      </Table>
    </Grid>
  );
}
