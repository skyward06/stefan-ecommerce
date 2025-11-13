import Link from "next/link";
import Delete from "@mui/icons-material/Delete";
import RemoveRedEye from "@mui/icons-material/RemoveRedEye";

import BazaarSwitch from "components/BazaarSwitch";
import usePageRow from "./hooks/use-page-row";
import { StyledIconButton, StyledTableCell, StyledTableRow } from "../styles";

interface Page {
  no: number;
  title: string;
  slug: string;
  route: string;
  isPublished: boolean;
}

export default function PageRow({ page }: { page: Page }) {
  const { isPublished, handleDeletePage, handlePublishPage } = usePageRow({
    published: page.isPublished,
    slug: page.slug
  });

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="center">{page.no}</StyledTableCell>
      <StyledTableCell align="center">{page.title}</StyledTableCell>
      <StyledTableCell align="center">{page.route}</StyledTableCell>

      <StyledTableCell align="center">
        <BazaarSwitch
          color="info"
          checked={isPublished}
          onChange={(_, checked) => handlePublishPage(checked)}
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/pages/${page.slug}`}>
          <StyledIconButton>
            <RemoveRedEye />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeletePage}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
