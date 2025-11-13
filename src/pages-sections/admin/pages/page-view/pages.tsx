"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import PageRow from "../page-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "center" },
  { id: "title", label: "Title", align: "center" },
  { id: "route", label: "Route", align: "center" },
  { id: "isPublished", label: "Published", align: "center" },
  { id: "action", label: "Action", align: "center" }
];

interface Page {
  id: string;
  slug: string;
  route: string;
  title: string;
  content: string;
  isPublished: boolean;
}

interface Props {
  pages: Page[];
  totalPages: number;
}

export function PagesPageView({ pages, totalPages }: Props) {
  const filteredPages = pages.map((item, index) => ({ no: index + 1, ...item }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Pages
      </Typography>

      <SearchBar
        buttonText="Add Page"
        url="/admin/pages/create"
        placeholder="Search Page..."
      />

      <Card>
        <TableContainer sx={{ minWidth: 600 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {filteredPages.length > 0 ? (
                filteredPages.map((page) => <PageRow key={page.id} page={page} />)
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
