import { useCallback } from "react";
import { useRouter } from "next/navigation";
import Avatar from "@mui/material/Avatar";
import Delete from "@mui/icons-material/Delete";
import Typography from "@mui/material/Typography";

import useToast from "hooks/useToast";
import FlexBox from "components/flex-box/flex-box";
import { StyledIconButton, StyledTableCell, StyledTableRow } from "../../styles";
import { deleteUser } from "services/users";
import Link from "next/link";
import Edit from "@mui/icons-material/Edit";

const STYLE = { fontWeight: 400 };

interface User {
  id: string;
  name: string;
  role: string;
  email: string;
  image: string;
  verified: boolean;
}

export default function UserRow({ user }: { user: User }) {
  const { email, name, role, image, verified, id } = user;

  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteUser = useCallback(
    async (id: string) => {
      const confirmation = window.prompt(
        "Are you sure you want to delete this user? If you delete this user, all of their data will be deleted. Type 'DELETE' to confirm."
      );

      if (!confirmation || confirmation !== "DELETE") return;

      try {
        await deleteUser(id);
        successToast("User deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    },
    [errorToast, router, successToast]
  );

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">
        <FlexBox alignItems="center" gap={1.5}>
          <Avatar alt={name} src={image} variant="rounded" />
          <Typography variant="h6">{name}</Typography>
        </FlexBox>
      </StyledTableCell>

      <StyledTableCell align="left" sx={STYLE}>
        {role}
      </StyledTableCell>

      <StyledTableCell align="left" sx={STYLE}>
        {email}
      </StyledTableCell>

      <StyledTableCell align="left">
        <Typography variant="body2" color={verified ? "success" : "error"}>
          {verified ? "Verified" : "Not Verified"}
        </Typography>
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/users/${id}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={() => handleDeleteUser(id)}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
