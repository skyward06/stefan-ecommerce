"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";

import Card from "@mui/material/Card";
import Table from "@mui/material/Table";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import TableBody from "@mui/material/TableBody";
import Typography from "@mui/material/Typography";
import Add from "@mui/icons-material/Add";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";

import { ZoneForm } from "../zone-form";
import Pagination from "components/pagination";
import { FlexBetween } from "components/flex-box";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";

import useToast from "hooks/useToast";
import apiClient from "lib/api";

import {
  StyledTableRow,
  StyledTableCell,
  StyledIconButton
} from "pages-sections/admin/styles";
import { IdName, ShippingZone } from "models/Shipping.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "city", label: "City", align: "left" },
  { id: "state", label: "State", align: "left" },
  { id: "country", label: "Country", align: "left" },
  { id: "actions", label: "Actions", align: "left" }
];

interface Props {
  totalPages: number;
  zones: ShippingZone[];
  countries: IdName[];
  shippingMethods: IdName[];
}

export function ShippingZonesPageView({
  zones,
  totalPages,
  countries,
  shippingMethods
}: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedZone, setSelectedZone] = useState<ShippingZone | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedZone(null);
  }, []);

  const handleEditState = useCallback(
    (zone: ShippingZone) => {
      setSelectedZone(zone);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleDeleteState = useCallback(
    async (zoneId: string) => {
      if (!confirm("Are you sure you want to delete this shipping zone?")) return;
      try {
        await apiClient.delete(`/shipping-zones/${zoneId}`);
        successToast("Shipping zone deleted successfully");
        router.refresh();
      } catch (error) {
        errorToast((error as Error).message);
      }
    },
    [router, successToast, errorToast]
  );

  return (
    <Container maxWidth="md" className="pt-2 pb-2">
      <FlexBetween gap={1} mb={4} flexWrap="wrap">
        <Typography variant="h3">Shipping Zones</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenModal}
        >
          Add Zone
        </Button>
      </FlexBetween>

      <Card>
        <Table>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {zones.length > 0 ? (
              zones.map((item, index) => (
                <StyledTableRow tabIndex={-1} key={item.id}>
                  <StyledTableCell align="left">{index + 1}</StyledTableCell>
                  <StyledTableCell align="left">{item.name || "N/A"}</StyledTableCell>

                  <StyledTableCell align="left">
                    {item.cities.map((c) => c.name).join(", ") || "N/A"}
                  </StyledTableCell>

                  <StyledTableCell align="left">
                    {item.states.map((s) => s.name).join(", ") || "N/A"}
                  </StyledTableCell>

                  <StyledTableCell align="left">
                    {item.countries.map((c) => c.name).join(", ") || "N/A"}
                  </StyledTableCell>

                  <StyledTableCell align="left">
                    <StyledIconButton onClick={() => handleEditState(item)}>
                      <Edit />
                    </StyledIconButton>

                    <StyledIconButton onClick={() => handleDeleteState(item.id)}>
                      <Delete />
                    </StyledIconButton>
                  </StyledTableCell>
                </StyledTableRow>
              ))
            ) : (
              <TableDataNotFound />
            )}
          </TableBody>
        </Table>

        <Pagination pageCount={totalPages} sx={{ mb: 4 }} />
      </Card>

      {openModal && (
        <ZoneForm
          open={openModal}
          zone={selectedZone}
          countries={countries}
          onClose={handleCloseModal}
          shippingMethods={shippingMethods}
        />
      )}
    </Container>
  );
}
