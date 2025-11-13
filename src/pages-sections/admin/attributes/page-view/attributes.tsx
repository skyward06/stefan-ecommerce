"use client";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import TableContainer from "@mui/material/TableContainer";

import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";
import Pagination from "components/pagination";
import AttributeRow from "../attribute-row";
import { Attribute } from "../type";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "values", label: "Values", align: "left" },
  { id: "action", label: "Action", align: "center" }
];

interface Props {
  totalPages: number;
  attributes: Attribute[];
}

export function AttributesPageView({ attributes, totalPages }: Props) {
  const filteredAttributes = attributes.map((attr, index) => ({
    ...attr,
    no: index + 1
  }));

  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Attributes
      </Typography>

      <Card>
        <TableContainer sx={{ minWidth: 660 }}>
          <Table>
            <TableHeader heading={tableHeading} />

            <TableBody>
              {filteredAttributes.length > 0 ? (
                filteredAttributes.map((attr) => (
                  <AttributeRow
                    key={attr.id}
                    no={attr.no}
                    name={attr.name}
                    slug={attr.slug}
                    values={attr.values}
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
