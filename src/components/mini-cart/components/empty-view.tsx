import Image from "next/image";
import Typography from "@mui/material/Typography";
import { EmptyViewRoot } from "../styles";

import shoppingBag from "assets/images/logos/shopping-bag.svg";

export default function EmptyCartView() {
  return (
    <EmptyViewRoot>
      <Image width={90} height={100} alt="banner" src={shoppingBag} />

      <Typography variant="body1" className="message">
        Your shopping bag is empty. Start shopping
      </Typography>
    </EmptyViewRoot>
  );
}
