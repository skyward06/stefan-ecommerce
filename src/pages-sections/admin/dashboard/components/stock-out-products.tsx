import Link from "next/link";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";

import { currency } from "lib/helpers";
import FlexBetween from "components/flex-box/flex-between";
import DataNotFound from "./not-found";
import DataListTable, { Head } from "./table";
import { StyledTableCell, StyledTableRow } from "./table/styles";

import { getStockOutProducts } from "../api/get-stock-out-products";

const tableHeading: Head[] = [
  { id: "product", label: "Product" },
  { id: "stock", label: "Stock" },
  { id: "amount", label: "Amount", align: "center" }
];

export default async function StockOutProducts() {
  const products = await getStockOutProducts();

  return (
    <Card>
      <FlexBetween px={3} py={2.5}>
        <Typography variant="h5">Stock Out Products</Typography>

        {products.length > 0 && (
          <Button
            size="small"
            color="info"
            variant="outlined"
            LinkComponent={Link}
            href="/admin/products"
          >
            All Products
          </Button>
        )}
      </FlexBetween>

      {products.length > 0 ? (
        <DataListTable tableHeading={tableHeading}>
          <TableBody>
            {products.map(({ id, name, price, quantity }) => (
              <StyledTableRow key={id}>
                <StyledTableCell align="left">{name}</StyledTableCell>
                <StyledTableCell align="center" sx={{ color: "error.main" }}>
                  {quantity}
                </StyledTableCell>

                <StyledTableCell align="center">{currency(price)}</StyledTableCell>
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
