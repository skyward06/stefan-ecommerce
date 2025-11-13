import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";

import BazaarSwitch from "components/BazaarSwitch";
import useCategoryRow from "./hooks/use-category-row";
import {
  StyledTableRow,
  CategoryWrapper,
  StyledTableCell,
  StyledIconButton
} from "../styles";

interface Category {
  no: number;
  name: string;
  slug: string;
  level: number;
  featured: boolean;
  parent?: string;
  icon: string | null;
}

export default function CategoryRow({ category }: { category: Category }) {
  const { name, level, featured, slug, parent, no, icon } = category || {};

  const { handleDeleteCategory, handleUpdateCategory, isFeatured } = useCategoryRow({
    featured,
    slug
  });

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">{no}</StyledTableCell>

      <StyledTableCell align="left">
        <CategoryWrapper>{name}</CategoryWrapper>
      </StyledTableCell>

      <StyledTableCell align="left">{parent ?? "N/A"}</StyledTableCell>

      <StyledTableCell align="left">
        {icon ? <Avatar alt={name} src={icon} variant="square" /> : "N/A"}
      </StyledTableCell>

      <StyledTableCell align="left">{level}</StyledTableCell>

      <StyledTableCell align="left">
        <BazaarSwitch
          color="info"
          checked={isFeatured}
          onChange={handleUpdateCategory(!isFeatured)}
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/categories/${slug}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteCategory}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
