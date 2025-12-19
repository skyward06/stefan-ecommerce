import Link from "next/link";
import Image from "next/image";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Chip from "@mui/material/Chip";
import CircularProgress from "@mui/material/CircularProgress";

import { StyledButton, Wrapper } from "./styles";

import illustration from "assets/images/illustrations/party-popper.svg";

interface OrderConfirmationPageViewProps {
  paymentStatus?: string;
  isCompleted?: boolean;
  order?: any;
  paymentId?: string;
}

// Map TXC payment status to user-friendly messages
const STATUS_MESSAGES: Record<
  string,
  {
    title: string;
    description: string;
    color: "success" | "warning" | "error" | "info" | "default";
  }
> = {
  COMPLETED: {
    title: "Your order is completed!",
    description: "You will be receiving confirmation email with order details.",
    color: "success"
  },
  OVERPAID: {
    title: "Payment received!",
    description:
      "We received your payment. You overpaid slightly - any excess will be refunded.",
    color: "success"
  },
  PENDING: {
    title: "Awaiting payment...",
    description:
      "We are waiting to receive your crypto payment. This page will update automatically.",
    color: "warning"
  },
  DETECTED: {
    title: "Payment detected!",
    description:
      "We detected your payment on the blockchain. Waiting for confirmation...",
    color: "info"
  },
  CONFIRMING: {
    title: "Confirming payment...",
    description: "Your payment is being confirmed on the blockchain. Almost there!",
    color: "info"
  },
  UNDERPAID: {
    title: "Payment incomplete",
    description: "The payment amount was less than required. Please contact support.",
    color: "error"
  },
  EXPIRED: {
    title: "Payment expired",
    description: "The payment window has expired. Please try again or contact support.",
    color: "error"
  },
  CANCELLED: {
    title: "Payment cancelled",
    description: "This payment has been cancelled.",
    color: "default"
  },
  REFUNDED: {
    title: "Payment refunded",
    description: "Your payment has been refunded.",
    color: "info"
  }
};

export function OrderConfirmationPageView({
  paymentStatus,
  isCompleted = true,
  order,
  paymentId
}: OrderConfirmationPageViewProps) {
  // Get status message or default to completed
  const statusConfig = paymentStatus
    ? STATUS_MESSAGES[paymentStatus] || STATUS_MESSAGES.PENDING
    : STATUS_MESSAGES.COMPLETED;

  const isPending =
    paymentStatus === "PENDING" ||
    paymentStatus === "DETECTED" ||
    paymentStatus === "CONFIRMING";

  return (
    <Container className="mt-2 mb-5">
      <Wrapper>
        {isCompleted ? (
          <Image width={116} height={116} alt="complete" src={illustration} />
        ) : isPending ? (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 2
            }}
          >
            <CircularProgress size={80} />
          </Box>
        ) : (
          <Box
            sx={{
              width: 116,
              height: 116,
              borderRadius: "50%",
              backgroundColor:
                statusConfig.color === "error" ? "error.lighter" : "warning.lighter",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
          >
            <Typography variant="h2">
              {statusConfig.color === "error" ? "❌" : "⚠️"}
            </Typography>
          </Box>
        )}

        <h1>{statusConfig.title}</h1>
        <p>{statusConfig.description}</p>

        {paymentStatus && (
          <Box sx={{ mb: 2 }}>
            <Chip
              label={paymentStatus.replace("_", " ")}
              color={statusConfig.color}
              size="small"
            />
          </Box>
        )}

        {order && (
          <Box sx={{ mb: 3, textAlign: "left", width: "100%", maxWidth: 400 }}>
            <Typography variant="subtitle2" color="text.secondary" gutterBottom>
              Order Details
            </Typography>
            <Typography variant="body2">
              Order ID: <strong>{order.orderId}</strong>
            </Typography>
            <Typography variant="body2">
              Total: <strong>${order.totalAmount?.toFixed(2)}</strong>
            </Typography>
            <Typography variant="body2">
              Items: <strong>{order.items?.length || 0}</strong>
            </Typography>
          </Box>
        )}

        {isPending && paymentId && (
          <Typography variant="caption" color="text.secondary" sx={{ mb: 2 }}>
            Payment ID: {paymentId}
          </Typography>
        )}

        <StyledButton
          color="primary"
          disableElevation
          variant="contained"
          className="button-link"
          LinkComponent={Link}
          href={isCompleted ? "/dashboard/orders" : "/checkout"}
        >
          {isCompleted ? "Go to Dashboard" : "Back to Checkout"}
        </StyledButton>

        {!isCompleted && (
          <StyledButton
            color="inherit"
            variant="outlined"
            className="button-link"
            LinkComponent={Link}
            href="/"
            sx={{ mt: 1 }}
          >
            Continue Shopping
          </StyledButton>
        )}
      </Wrapper>
    </Container>
  );
}
