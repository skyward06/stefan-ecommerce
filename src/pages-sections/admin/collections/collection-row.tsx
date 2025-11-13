import Link from "next/link";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";

import useCollection from "./hooks/use-collection";
import { StyledTableRow, StyledTableCell, StyledIconButton } from "../styles";

interface Item {
  no: number;
  id: string;
  name: string;
  slug: string;
  products: number;
}

export default function CollectionRow({ item }: { item: Item }) {
  const { products, name, no, slug } = item;
  // const { handleDeleteCollection } = useCollection(slug);

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">{no}</StyledTableCell>
      <StyledTableCell align="left">{name}</StyledTableCell>
      <StyledTableCell align="left">{slug}</StyledTableCell>
      <StyledTableCell align="left">{products}</StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/products/collection/${slug}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        {/* <StyledIconButton onClick={handleDeleteCollection}>
          <Delete />
        </StyledIconButton> */}
      </StyledTableCell>
    </StyledTableRow>
  );
}
