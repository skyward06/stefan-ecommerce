"use client";

import { memo } from "react";
import Link from "next/link";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Delete from "@mui/icons-material/Delete";
import Edit from "@mui/icons-material/Edit";

import { TableRow } from "../table-row";
import { useAddressItem } from "./hooks/use-address-item";
import Address from "models/Address.model";

export function AddressListItem({ address }: { address: Address }) {
  const { handleDeleteAddress } = useAddressItem();

  return (
    <TableRow sx={{ gridTemplateColumns: "1fr 3fr 1fr 1fr" }}>
      <Typography noWrap variant="body1">
        {address.name}
      </Typography>

      <Typography noWrap variant="body1">
        {address.addressLine}, {address.state.name}, {address.country.name}
      </Typography>

      <Typography noWrap variant="body1">
        {address.phone}
      </Typography>

      <AddressActions id={address.id} onDelete={handleDeleteAddress} />
    </TableRow>
  );
}

const AddressActions = memo(
  ({ id, onDelete }: { id: string; onDelete: (id: string) => void }) => (
    <Typography noWrap variant="body1" color="grey.600" textAlign="end">
      <Link href={`/dashboard/address/${id}`}>
        <IconButton aria-label="Edit address">
          <Edit fontSize="small" color="inherit" />
        </IconButton>
      </Link>

      <IconButton onClick={() => onDelete(id)} aria-label="Delete address">
        <Delete fontSize="small" color="inherit" />
      </IconButton>
    </Typography>
  )
);

AddressActions.displayName = "AddressActions";
