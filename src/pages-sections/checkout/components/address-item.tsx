import { memo, useCallback } from "react";
import { useRouter } from "next/navigation";
import { Controller } from "react-hook-form";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import DeleteOutline from "@mui/icons-material/DeleteOutline";
import ModeEditOutline from "@mui/icons-material/ModeEditOutline";

import useToast from "hooks/useToast";
import { AddressCard } from "../styles";
import { deleteAddress } from "services/address";
import Address from "models/Address.model";

interface Props {
  address: Address;
  onEdit: () => void;
}

function AddressItem({ address, onEdit }: Props) {
  const router = useRouter();
  const { errorToast, successToast } = useToast();

  const handleDelete = useCallback(
    async (id: string) => {
      if (!window.confirm("Are you sure you want to delete this address?")) return;

      try {
        await deleteAddress(id);
        successToast("Address deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [errorToast, successToast, router]
  );

  return (
    <Controller
      name="address"
      render={({ field, formState }) => (
        <AddressCard
          onChange={field.onChange}
          active={address.id === field.value}
          error={!!formState.errors.address}
          onClick={() => field.onChange(address.id)}
        >
          <div className="icon-group">
            <IconButton
              size="small"
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
            >
              <ModeEditOutline fontSize="inherit" />
            </IconButton>

            <IconButton
              size="small"
              color="error"
              onClick={(e) => {
                e.stopPropagation();
                handleDelete(address.id);
              }}
            >
              <DeleteOutline fontSize="inherit" />
            </IconButton>
          </div>

          <Typography noWrap variant="h6">
            {address.name}
          </Typography>

          <Typography variant="body1">{address.addressLine}</Typography>

          <Typography variant="body1">
            {address.city.name}, {address.state.name}, {address.country.name}
          </Typography>

          <Typography variant="body1">{address.phone}</Typography>
        </AddressCard>
      )}
    />
  );
}

export default memo(AddressItem);
