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

import { ShippingMethodForm } from "../method-form";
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
import { ShippingMethod } from "models/Shipping.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "rate", label: "Shipping Rate", align: "left" },
  { id: "actions", label: "Actions", align: "left" }
];

interface Props {
  totalPages: number;
  methods: ShippingMethod[];
}

export function ShippingMethodsPageView({ methods, totalPages }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<ShippingMethod | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedMethod(null);
  }, []);

  const handleEditMethod = useCallback(
    (method: ShippingMethod) => {
      setSelectedMethod(method);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleDeleteMethod = useCallback(
    async (methodId: string) => {
      if (!confirm("Are you sure you want to delete this shipping method?")) return;

      try {
        await apiClient.delete(`/shipping-methods/${methodId}`);
        successToast("Shipping Method deleted successfully");
        router.refresh();
      } catch (error) {
        errorToast((error as Error).message);
      }
    },
    [errorToast, successToast, router]
  );

  return (
    <Container maxWidth="md" className="pt-2 pb-2">
      <FlexBetween gap={1} mb={4} flexWrap="wrap">
        <Typography variant="h3">Shipping Methods</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenModal}
        >
          Add Method
        </Button>
      </FlexBetween>

      <Card>
        <Table sx={{ minWidth: 500 }}>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {methods.length > 0 ? (
              methods.map((item, index) => (
                <StyledTableRow tabIndex={-1} key={item.id}>
                  <StyledTableCell align="left">{index + 1}</StyledTableCell>
                  <StyledTableCell align="left">{item.name}</StyledTableCell>

                  <StyledTableCell align="left">
                    {item.shippingRates.length > 0
                      ? currency(item.shippingRates[0]?.rate)
                      : "N/A"}
                  </StyledTableCell>

                  <StyledTableCell align="left">
                    <StyledIconButton onClick={() => handleEditMethod(item)}>
                      <Edit />
                    </StyledIconButton>
                    <StyledIconButton onClick={() => handleDeleteMethod(item.id)}>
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
        <ShippingMethodForm
          open={openModal}
          method={selectedMethod}
          onClose={handleCloseModal}
        />
      )}
    </Container>
  );
}
