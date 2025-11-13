"use client";

import { useSession } from "next-auth/react";
import Card from "@mui/material/Card";
import { styled } from "@mui/material/styles";
import Typography from "@mui/material/Typography";

import LazyImage from "components/LazyImage";
import { currency } from "lib/helpers";

import illustration from "assets/images/illustrations/dashboard/welcome.svg";

// STYLED COMPONENTS
const StyledRoot = styled(Card)(({ theme }) => ({
  padding: 24,
  display: "flex",
  position: "relative",
  flexDirection: "column",
  ".img-wrapper": {
    maxWidth: 150,
    right: 24,
    bottom: 0,
    position: "absolute",
    [theme.breakpoints.down("sm")]: { display: "none" }
  }
}));

export default function WelcomeCard({ salesAmount }: { salesAmount: number }) {
  const { data } = useSession();

  return (
    <StyledRoot>
      <Typography variant="h5" color="info.main">
        Hi, {data?.user?.name ?? "Admin"}!
      </Typography>

      <Typography variant="body1" color="grey.600">
        Here’s what happening with your store today!
      </Typography>

      <Typography variant="h3" sx={{ mt: 1.5 }}>
        {currency(salesAmount)}
      </Typography>

      <Typography variant="body1" color="grey.600">
        Today’s total sales
      </Typography>

      <div className="img-wrapper">
        <LazyImage priority alt="Welcome" src={illustration} />
      </div>
    </StyledRoot>
  );
}
