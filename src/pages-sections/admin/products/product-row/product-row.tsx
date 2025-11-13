import Link from "next/link";
import Avatar from "@mui/material/Avatar";
import Typography from "@mui/material/Typography";
import Edit from "@mui/icons-material/Edit";
import Delete from "@mui/icons-material/Delete";
import RemoveRedEye from "@mui/icons-material/RemoveRedEye";

import useProductRow from "./use-product-row";
import FlexBox from "components/flex-box/flex-box";
import BazaarSwitch from "components/BazaarSwitch";
import { currency } from "lib/helpers";

import {
  StyledTableRow,
  CategoryWrapper,
  StyledTableCell,
  StyledIconButton
} from "../../styles";

interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  brand: string | null;
  shop: string | null;
  image: string | null;
  category: string | null;
  published: boolean;
}

export default function ProductRow({ product }: { product: Product }) {
  const { category, name, price, image, brand, id, published, slug, shop } = product;

  const { isVendor, productPublish, handleDeleteProduct, handleProductPublish } =
    useProductRow({
      slug,
      published
    });

  return (
    <StyledTableRow tabIndex={-1} role="checkbox">
      <StyledTableCell align="left">
        <FlexBox alignItems="center" gap={1.5}>
          {image && <Avatar alt={name} src={image} sx={{ borderRadius: 2 }} />}

          <div>
            <Typography variant="h6">{name}</Typography>

            <Typography variant="body1" fontSize={13} color="grey.600">
              #{id}
            </Typography>
          </div>
        </FlexBox>
      </StyledTableCell>

      <StyledTableCell align="left">
        <CategoryWrapper>{category ?? "N/A"}</CategoryWrapper>
      </StyledTableCell>

      <StyledTableCell align="left">{brand ?? "N/A"}</StyledTableCell>
      <StyledTableCell align="left">{shop ?? "N/A"}</StyledTableCell>
      <StyledTableCell align="left">{currency(price)}</StyledTableCell>

      <StyledTableCell align="left">
        <BazaarSwitch
          color="info"
          checked={productPublish}
          onChange={handleProductPublish(!productPublish)}
        />
      </StyledTableCell>

      <StyledTableCell align="center">
        <Link href={isVendor ? `/vendor/products/${slug}` : `/admin/products/${slug}`}>
          <StyledIconButton>
            <Edit />
          </StyledIconButton>
        </Link>

        <Link href={`/products/${slug}`}>
          <StyledIconButton>
            <RemoveRedEye />
          </StyledIconButton>
        </Link>

        <StyledIconButton onClick={handleDeleteProduct}>
          <Delete />
        </StyledIconButton>
      </StyledTableCell>
    </StyledTableRow>
  );
}
