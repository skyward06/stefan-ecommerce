"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import ManufacturerRow from "../manufacturer-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";

import Manufacturer from "models/Manufacturer.model";

const tableHeading: TableColDef[] = [
  { id: "id", label: "ID", align: "center" },
  { id: "name", label: "Name", align: "center" },
  { id: "email", label: "Email", align: "center" },
  { id: "phone", label: "Phone", align: "center" },
  { id: "country", label: "Country", align: "center" },
  { id: "action", label: "Action", align: "center" }
];

interface Props {
  manufacturers: Manufacturer[];
  totalPages: number;
}

export function ManufacturersPageView({ manufacturers, totalPages }: Props) {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Product Manufacturers
      </Typography>

      <SearchBar
        buttonText="Add Manufacturer"
        url="/admin/manufacturers/create"
        placeholder="Search Manufacturer..."
      />

      <Card>
        <TableContainer sx={{ minWidth: 600 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {manufacturers.length > 0 ? (
                manufacturers.map((manufacturer, index) => (
                  <ManufacturerRow
                    no={index + 1}
                    key={manufacturer.id}
                    manufacturer={manufacturer}
                  />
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
