import Link from "next/link";
import { useCallback } from "react";
import { useRouter } from "next/navigation";
import Chip from "@mui/material/Chip";
import { capitalize } from "@mui/material/utils";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";

import useToast from "hooks/useToast";
import FlexBox from "components/flex-box/flex-box";
import { StyledTableRow, StyledTableCell, StyledIconButton } from "../styles";
import { deleteAttribute } from "services/attributes";
import { Attribute } from "./type";

type Props = Omit<Attribute, "id"> & { no: number };

export default function AttributeRow({ name, no, slug, values }: Props) {
  const router = useRouter();
  const { successToast, errorToast } = useToast();

  const handleDeleteAttribute = useCallback(async () => {
    if (window.confirm("Are you want to delete this attribute?")) {
      try {
        await deleteAttribute(slug);
        successToast("Attribute deleted successfully!");
        router.refresh();
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : "An unknown error occurred";
        errorToast(errorMessage);
      }
    }
  }, [slug, router, successToast, errorToast]);

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">{no}</StyledTableCell>

      <StyledTableCell align="left">{name}</StyledTableCell>

      <StyledTableCell align="left">
        <FlexBox gap={1}>
          {values.map(({ value, id }) => (
            <Chip key={id} size="small" color="default" label={capitalize(value)} />
          ))}
        </FlexBox>
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/attributes/${slug}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteAttribute}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
