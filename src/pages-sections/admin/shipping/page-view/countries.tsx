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

import { CountryForm } from "../country-form";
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
import { Country } from "models/Shipping.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "code", label: "Code", align: "left" },
  { id: "actions", label: "Actions", align: "left" }
];

interface Props {
  totalPages: number;
  countries: Country[];
}

export function CountriesPageView({ countries, totalPages }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedCountry(null);
  }, []);

  const handleEditCountry = useCallback(
    (country: Country) => {
      setSelectedCountry(country);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleDeleteCountry = useCallback(
    async (countryId: string) => {
      if (!confirm("Are you sure you want to delete this country?")) return;

      try {
        await apiClient.delete(`/countries/${countryId}`);
        successToast("Country deleted successfully");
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
        <Typography variant="h3">Shipping Countries</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenModal}
        >
          Add Country
        </Button>
      </FlexBetween>

      <Card>
        <Table>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {countries.length > 0 ? (
              countries.map((item, index) => (
                <StyledTableRow tabIndex={-1} key={item.id}>
                  <StyledTableCell align="left">{index + 1}</StyledTableCell>
                  <StyledTableCell align="left">{item.name}</StyledTableCell>
                  <StyledTableCell align="left">{item.code}</StyledTableCell>
                  <StyledTableCell align="left">
                    <StyledIconButton onClick={() => handleEditCountry(item)}>
                      <Edit />
                    </StyledIconButton>

                    <StyledIconButton onClick={() => handleDeleteCountry(item.id)}>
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
        <CountryForm
          open={openModal}
          country={selectedCountry}
          onClose={handleCloseModal}
        />
      )}
    </Container>
  );
}
