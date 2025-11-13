"use client";

import { useMemo } from "react";
import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import Toolbar from "../toolbar";
import ProductRow from "../product-row";
import Pagination from "components/pagination";
import { TableDataNotFound, TableHeader, TableColDef } from "components/data-table";

const tableHeading: TableColDef[] = [
  { id: "name", label: "Name", align: "left" },
  { id: "category", label: "Category", align: "left" },
  { id: "brand", label: "Brand", align: "left" },
  { id: "shop", label: "Shop", align: "left" },
  { id: "price", label: "Price", align: "left" },
  { id: "published", label: "Published", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  createdAt: Date;
  images: string[];
  isPublished: boolean;
  shop: { name: string } | null;
  brand: { id: string; name: string } | null;
  category: { id: string; name: string } | null;
}

export function ProductsPageView({
  products,
  totalPages
}: {
  products: Product[];
  totalPages: number;
}) {
  const filteredProducts = useMemo(() => {
    return products.map((item, index) => ({
      no: index + 1,
      id: item.id,
      slug: item.slug,
      name: item.name,
      price: item.price,
      createdAt: item.createdAt,
      published: item.isPublished,
      shop: item.shop?.name || "N/A",
      brand: item.brand?.name || "N/A",
      category: item.category?.name || "N/A",
      image: item.images.length > 0 ? item.images[0] : null
    }));
  }, [products]);

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Product List
      </Typography>

      <Toolbar />

      <Card>
        <TableContainer sx={{ minWidth: 900 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <ProductRow key={product.id} product={product} />
                ))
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
