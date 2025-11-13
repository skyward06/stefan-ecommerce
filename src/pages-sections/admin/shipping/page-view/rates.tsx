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

import { RateForm } from "../rate-form";
import Pagination from "components/pagination";
import { FlexBetween } from "components/flex-box";
import { TableColDef, TableDataNotFound, TableHeader } from "components/data-table";

import useToast from "hooks/useToast";
import apiClient from "lib/api";
import { currency } from "lib/helpers";

import {
  StyledTableRow,
  StyledTableCell,
  StyledIconButton
} from "pages-sections/admin/styles";
import { IdName, ShippingRate } from "models/Shipping.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "shippingMethod", label: "Shipping Method", align: "left" },
  { id: "shippingZone", label: "Shipping Zone", align: "left" },
  { id: "rate", label: "Shipping Rate", align: "left" },
  { id: "actions", label: "Actions", align: "left" }
];

interface Props {
  totalPages: number;
  rates: ShippingRate[];
  shippingZones: IdName[];
  shippingMethods: IdName[];
}

export function ShippingRatesPageView({
  rates,
  totalPages,
  shippingZones,
  shippingMethods
}: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedRate, setSelectedRate] = useState<ShippingRate | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedRate(null);
  }, []);

  const handleEditRate = useCallback(
    (rate: ShippingRate) => {
      setSelectedRate(rate);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleDeleteRate = useCallback(
    async (rateId: string) => {
      if (!confirm("Are you sure you want to delete this shipping rate?")) return;
      try {
        await apiClient.delete(`/shipping-rates/${rateId}`);
        successToast("Shipping rate deleted successfully");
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
        <Typography variant="h3">Shipping Rates</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenModal}
        >
          Add Rate
        </Button>
      </FlexBetween>

      <Card>
        <Table>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {rates.length > 0 ? (
              rates.map((item, index) => (
                <StyledTableRow tabIndex={-1} key={item.id}>
                  <StyledTableCell align="left">{index + 1}</StyledTableCell>

                  <StyledTableCell align="left">
                    {item.shippingMethod.name || "N/A"}
                  </StyledTableCell>

                  <StyledTableCell align="left">
                    {item.shippingZone?.name || "N/A"}
                  </StyledTableCell>

                  <StyledTableCell align="left">{currency(item.rate)}</StyledTableCell>

                  <StyledTableCell align="left">
                    <StyledIconButton onClick={() => handleEditRate(item)}>
                      <Edit />
                    </StyledIconButton>

                    <StyledIconButton onClick={() => handleDeleteRate(item.id)}>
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
        <RateForm
          open={openModal}
          rate={selectedRate}
          onClose={handleCloseModal}
          shippingZones={shippingZones}
          shippingMethods={shippingMethods}
        />
      )}
    </Container>
  );
}
