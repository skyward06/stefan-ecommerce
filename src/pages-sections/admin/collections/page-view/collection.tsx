"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";

import CollectionRow from "../collection-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";
import Collection from "models/Collection.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "slug", label: "Slug", align: "left" },
  { id: "products", label: "Products", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Props {
  totalPages: number;
  collections: Collection[];
}

export function CollectionPageView({ collections, totalPages }: Props) {
  const filteredCollections = collections.map((item, index) => ({
    ...item,
    no: index + 1,
    products: item.products?.length || 0
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Collection List
      </Typography>

      <SearchBar
        buttonText="Add Collection"
        placeholder="Search collection..."
        url="/admin/products/collection/create"
      />

      <Card>
        <Table sx={{ minWidth: 500 }}>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {filteredCollections.length > 0 ? (
              filteredCollections.map((item) => (
                <CollectionRow key={item.id} item={item} />
              ))
            ) : (
              <TableDataNotFound />
            )}
          </TableBody>
        </Table>

        <Pagination pageCount={totalPages} sx={{ mb: 4 }} />
      </Card>
    </div>
  );
}
