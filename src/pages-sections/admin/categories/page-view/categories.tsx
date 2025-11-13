"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import CategoryRow from "../category-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "parent", label: "Parent Category", align: "left" },
  { id: "icon", label: "Icon", align: "left" },
  { id: "level", label: "Level", align: "left" },
  { id: "featured", label: "Featured", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Category {
  name: string;
  slug: string;
  level: number;
  isFeatured: boolean;
  icon: string | null;
  parentCategory: { name: string } | null;
}

interface Props {
  totalPages: number;
  categories: Category[];
}

export function CategoriesPageView({ categories, totalPages }: Props) {
  const filteredCategories = categories.map((item, index) => ({
    no: index + 1,
    name: item.name,
    slug: item.slug,
    level: item.level,
    featured: item.isFeatured,
    parent: item.parentCategory?.name,
    icon: item.icon ? item.icon : null
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Product Categories
      </Typography>

      <SearchBar
        buttonText="Add Category"
        url="/admin/categories/create"
        placeholder="Search Category..."
      />

      <Card>
        <TableContainer sx={{ minWidth: 900 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {filteredCategories.length > 0 ? (
                filteredCategories.map((category) => (
                  <CategoryRow key={category.no} category={category} />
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
