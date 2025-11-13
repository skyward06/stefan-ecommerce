"use client";

import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import { styled } from "@mui/material/styles";

const StyledRoot = styled("div")(() => ({
  height: "100vh",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  ".error-card": {
    padding: "2rem",
    textAlign: "center",
  },
  ".error-title": {
    marginBottom: "1rem",
  },
}));

interface Props {
  reset: () => void;
  error: Error & { digest?: string };
}

export default function Error({ error, reset }: Props) {
  console.error(error.message);

  return (
    <StyledRoot>
      <Card className="error-card">
        <Typography variant="h1" className="error-title">
          Something went wrong!
        </Typography>

        <Button color="error" variant="contained" onClick={reset}>
          Try again
        </Button>
      </Card>
    </StyledRoot>
  );
}
