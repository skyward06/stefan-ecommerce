import Link from "next/link";
import Image from "next/image";
import Container from "@mui/material/Container";

import { StyledButton, Wrapper } from "./styles";

import illustration from "assets/images/illustrations/party-popper.svg";

export function OrderConfirmationPageView() {
  return (
    <Container className="mt-2 mb-5">
      <Wrapper>
        <Image width={116} height={116} alt="complete" src={illustration} />
        <h1>Your order is completed!</h1>
        <p>You will be receiving confirmation email with order details.</p>

        <StyledButton
          color="primary"
          disableElevation
          variant="contained"
          className="button-link"
          LinkComponent={Link}
          href="/dashboard/orders"
        >
          Go to Dashboard
        </StyledButton>
      </Wrapper>
    </Container>
  );
}
