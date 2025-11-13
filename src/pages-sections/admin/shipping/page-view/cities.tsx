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

import { CityForm } from "../city-form";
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
import { State, City } from "models/Shipping.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "state", label: "State", align: "left" },
  { id: "country", label: "Country", align: "left" },
  { id: "actions", label: "Actions", align: "left" }
];

interface Props {
  cities: City[];
  states: State[];
  totalPages: number;
}

export function CitiesPageView({ cities, totalPages, states }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedCity(null);
  }, []);

  const handleEditCity = useCallback(
    (city: City) => {
      setSelectedCity(city);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleDeleteCity = useCallback(
    async (cityId: string) => {
      if (!confirm("Are you sure you want to delete this city?")) return;

      try {
        await apiClient.delete(`/cities/${cityId}`);
        successToast("City deleted successfully");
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
        <Typography variant="h3">Shipping State Cities</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenModal}
        >
          Add City
        </Button>
      </FlexBetween>

      <Card>
        <Table sx={{ minWidth: 500 }}>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {cities.length > 0 ? (
              cities.map((item, index) => (
                <StyledTableRow tabIndex={-1} key={item.id}>
                  <StyledTableCell align="left">{index + 1}</StyledTableCell>
                  <StyledTableCell align="left">{item.name}</StyledTableCell>
                  <StyledTableCell align="left">{item.state.name}</StyledTableCell>
                  <StyledTableCell align="left">
                    {item.state.country.name}
                  </StyledTableCell>

                  <StyledTableCell align="left">
                    <StyledIconButton onClick={() => handleEditCity(item)}>
                      <Edit />
                    </StyledIconButton>
                    <StyledIconButton onClick={() => handleDeleteCity(item.id)}>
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
        <CityForm
          states={states}
          open={openModal}
          city={selectedCity}
          onClose={handleCloseModal}
        />
      )}
    </Container>
  );
}
