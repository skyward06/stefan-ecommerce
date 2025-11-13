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

import { StateForm } from "../state-form";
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
import { IdName, State } from "models/Shipping.model";

const tableHeading: TableColDef[] = [
  { id: "no", label: "No", align: "left" },
  { id: "name", label: "Name", align: "left" },
  { id: "state", label: "State", align: "left" },
  { id: "actions", label: "Actions", align: "left" }
];

interface Props {
  states: State[];
  totalPages: number;
  countries: IdName[];
}

export function StatesPageView({ states, countries, totalPages }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();
  const [openModal, setOpenModal] = useState(false);
  const [selectedState, setSelectedState] = useState<State | null>(null);

  const handleOpenModal = useCallback(() => {
    setOpenModal(true);
  }, []);

  const handleCloseModal = useCallback(() => {
    setOpenModal(false);
    setSelectedState(null);
  }, []);

  const handleEditState = useCallback(
    (state: State) => {
      setSelectedState(state);
      handleOpenModal();
    },
    [handleOpenModal]
  );

  const handleDeleteState = useCallback(
    async (stateId: string) => {
      if (!confirm("Are you sure you want to delete this state?")) return;

      try {
        await apiClient.delete(`/states/${stateId}`);
        successToast("State deleted successfully");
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
        <Typography variant="h3">Shipping Country States</Typography>

        <Button
          disableElevation
          color="info"
          variant="contained"
          startIcon={<Add />}
          onClick={handleOpenModal}
        >
          Add State
        </Button>
      </FlexBetween>

      <Card>
        <Table>
          <TableHeader heading={tableHeading} />

          <TableBody>
            {states.length > 0 ? (
              states.map((item, index) => (
                <StyledTableRow tabIndex={-1} key={item.id}>
                  <StyledTableCell align="left">{index + 1}</StyledTableCell>
                  <StyledTableCell align="left">{item.name}</StyledTableCell>
                  <StyledTableCell align="left">{item.country.name}</StyledTableCell>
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
        <StateForm
          open={openModal}
          state={selectedState}
          countries={countries}
          onClose={handleCloseModal}
        />
      )}
    </Container>
  );
}
