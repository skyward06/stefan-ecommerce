import Image from "next/image";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

import shoppingBag from "assets/images/logos/shopping-bag.svg";

export default function EmptyCart() {
  return (
    <Box
      sx={{
        mt: 6,
        display: "flex",
        alignItems: "center",
        flexDirection: "column",
        justifyContent: "center",
        height: "100%",
        ".message": {
          maxWidth: 200,
          marginTop: "1rem",
          textAlign: "center"
        }
      }}
    >
      <Image width={90} height={100} alt="banner" src={shoppingBag} />

      <Typography variant="body1" className="message">
        Your shopping bag is empty. Start shopping
      </Typography>
    </Box>
  );
}
