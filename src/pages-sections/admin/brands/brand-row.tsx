import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Delete from "@mui/icons-material/Delete";
import RemoveRedEye from "@mui/icons-material/RemoveRedEye";
import useBrandRow from "./hooks/use-brand-row";
import BazaarSwitch from "components/BazaarSwitch";
import { StyledIconButton, StyledTableCell, StyledTableRow } from "../styles";

interface Brand {
  no: number;
  name: string;
  logo: string | null;
  slug: string;
  category: string;
  featured: boolean;
}

export default function BrandRow({ brand }: { brand: Brand }) {
  const { name, featured, logo, no, slug, category } = brand;

  const { handleDeleteBrand, handleUpdateBrand, isFeatured } = useBrandRow({
    slug,
    featured
  });

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="center">{no}</StyledTableCell>

      <StyledTableCell align="center">{name}</StyledTableCell>
      <StyledTableCell align="center">{category}</StyledTableCell>

      <StyledTableCell align="center">
        {logo ? (
          <Avatar
            alt={name}
            src={logo}
            variant="rounded"
            sx={{ margin: "auto" }}
            slotProps={{
              img: {
                style: {
                  objectFit: "contain"
                }
              }
            }}
          />
        ) : (
          "N/A"
        )}
      </StyledTableCell>

      <StyledTableCell align="center">
        <BazaarSwitch
          color="info"
          checked={isFeatured}
          onChange={handleUpdateBrand(!featured)}
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={`/admin/brands/${slug}`}>
          <StyledIconButton>
            <RemoveRedEye />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteBrand}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
