"use client";

import Link from "next/link";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Clear from "@mui/icons-material/Clear";

import CartBag from "icons/CartBag";
import useDrawer from "hooks/use-drawer";
import CartListItem from "./components/cart-item";
import EmptyCartView from "./components/empty-view";

import { currency } from "lib/helpers";
import { StyledRoot } from "./styles";

import Cart from "models/Cart.model";

export default function MiniCart({ cart }: { cart: Cart }) {
  const { handleClose, handleBack } = useDrawer();

  const { totalItems, items } = cart;
  const totalItemsPrice = items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <StyledRoot hasItems={totalItems > 0}>
      <div className="header">
        <div className="heading">
          <CartBag color="inherit" />
          <Typography variant="h6">{totalItems} items</Typography>
        </div>

        <IconButton onClick={handleBack}>
          <Clear />
        </IconButton>
      </div>

      <Divider />

      <div className="cart-items">
        {totalItems > 0 ? (
          items.map((item) => <CartListItem key={item.id} item={item} />)
        ) : (
          <EmptyCartView />
        )}
      </div>

      {totalItems > 0 && (
        <div className="cart-bottom">
          <Button
            fullWidth
            disableElevation
            size="large"
            color="primary"
            href="/checkout"
            variant="contained"
            onClick={handleClose}
            LinkComponent={Link}
          >
            Checkout Now ({currency(totalItemsPrice)})
          </Button>
        </div>
      )}
    </StyledRoot>
  );
}
