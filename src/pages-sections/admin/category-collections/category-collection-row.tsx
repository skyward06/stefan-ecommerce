import Link from "next/link";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";

import useCategoryCollection from "./hooks/use-category-collection";
import { StyledTableRow, StyledTableCell, StyledIconButton } from "../styles";
import { CollectionRowItem } from "./types";

interface Props {
  item: CollectionRowItem;
}

export default function CategoryCollectionRow({ item }: Props) {
  const { handleDeleteCollection, isDeleting } = useCategoryCollection(item.slug);

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">{item.no}</StyledTableCell>
      <StyledTableCell align="left">{item.name}</StyledTableCell>
      <StyledTableCell align="left">{item.slug}</StyledTableCell>
      <StyledTableCell align="left">{item.categories}</StyledTableCell>
      <StyledTableCell align="center">
        <Link href={`/admin/categories/collections/${item.slug}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteCollection} disabled={isDeleting}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
