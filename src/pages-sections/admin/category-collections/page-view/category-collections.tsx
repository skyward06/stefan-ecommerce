"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";

import SearchBar from "pages-sections/admin/search-bar";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import CategoryCollectionRow from "../category-collection-row";
import { CategoryCollection } from "../types";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "slug", label: "Slug", align: "left" },
  { id: "categories", label: "Categories", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Props {
  collections: CategoryCollection[];
}

export function CategoryCollectionsPageView({ collections }: Props) {
  const filtered = collections.map((item, index) => ({
    no: index + 1,
    id: item.id,
    name: item.name,
    slug: item.slug,
    categories: item.categories?.length || 0
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Category Collection List
      </Typography>

      <SearchBar
        buttonText="Add Collection"
        placeholder="Search collection..."
        url="/admin/categories/collections/create"
      />

      <Card>
        <Table sx={{ minWidth: 500 }}>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {filtered.length > 0 ? (
              filtered.map((item) => <CategoryCollectionRow key={item.id} item={item} />)
            ) : (
              <TableDataNotFound />
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
