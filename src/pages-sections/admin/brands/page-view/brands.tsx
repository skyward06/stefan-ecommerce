"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import BrandRow from "../brand-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";

const tableHeading: TableColDef[] = [
  { id: "id", label: "ID", align: "center" },
  { id: "name", label: "Name", align: "center" },
  { id: "category", label: "Category", align: "center" },
  { id: "logo", label: "Logo", align: "center" },
  { id: "featured", label: "Featured", align: "center" },
  { id: "action", label: "Action", align: "center" }
];

interface Brand {
  id: string;
  name: string;
  slug: string;
  logo: string | null;
  isFeatured: boolean;
  category: { id: string; name: string } | null;
}

interface Props {
  totalPages: number;
  brands: Brand[];
}

export function BrandsPageView({ brands, totalPages }: Props) {
  const filteredBrands = brands.map((item, index) => ({
    no: index + 1,
    id: item.id,
    slug: item.slug,
    name: item.name,
    featured: item.isFeatured,
    category: item.category?.name || "N/A",
    logo: item.logo ? item.logo : null
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Product Brands
      </Typography>

      <SearchBar
        buttonText="Add Brand"
        url="/admin/brands/create"
        placeholder="Search Brand..."
      />

      <Card>
        <TableContainer sx={{ minWidth: 600 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {filteredBrands.length > 0 ? (
                filteredBrands.map((brand) => <BrandRow key={brand.id} brand={brand} />)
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
