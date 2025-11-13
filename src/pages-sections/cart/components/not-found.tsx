import Image from "next/image";
import Typography from "@mui/material/Typography";
import { FlexBox } from "components/flex-box";

// IMPORT IMAGE
import emptyBag from "assets/images/logos/shopping-bag.svg";

export default function EmptyCartView() {
  return (
    <FlexBox
      alignItems="center"
      flexDirection="column"
      justifyContent="center"
      height="calc(100dvh - 144px)">
      <Image width={150} alt="banner" src={emptyBag} />

      <Typography fontSize={17} mt={2} color="grey.600" textAlign="center" maxWidth={250}>
        Your shopping bag is empty. Start shopping
      </Typography>
    </FlexBox>
  );
}
