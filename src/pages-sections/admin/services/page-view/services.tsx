"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import ServiceRow from "../components/service-row";
import Pagination from "components/pagination";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import SearchBar from "pages-sections/admin/search-bar";
import type Service from "models/Service.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "title", label: "Name", align: "left" },
  { id: "icon", label: "Icon", align: "left" },
  { id: "description", label: "Body", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Props {
  services: Service[];
  totalPages: number;
}

export function ServicesPageView({ services, totalPages }: Props) {
  const reshapedServices = services.map((item, index) => ({
    id: item.id,
    no: index + 1,
    title: item.title,
    description: item.description,
    icon: item.icon ? item.icon : null
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Services
      </Typography>

      <SearchBar
        buttonText="Add Service"
        url="/admin/services/create"
        placeholder="Search Service..."
      />

      <Card>
        <TableContainer sx={{ minWidth: 900 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {reshapedServices.length > 0 ? (
                reshapedServices.map((service) => (
                  <ServiceRow
                    key={service.id}
                    id={service.id}
                    no={service.no}
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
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
