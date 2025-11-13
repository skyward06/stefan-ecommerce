"use client";

import { useRouter } from "next/navigation";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import LazyImage from "components/LazyImage";
import { FlexBox, FlexRowCenter } from "components/flex-box";

import notFound from "assets/images/illustrations/404.svg";

export default function NotFoundPageView() {
  const router = useRouter();

  return (
    <FlexRowCenter px={2} minHeight="100vh" flexDirection="column">
      <Box maxWidth={320} width="100%" mb={3}>
        <LazyImage alt="Not Found!" src={notFound} />
      </Box>

      <FlexBox flexWrap="wrap" gap={2}>
        <Button variant="outlined" color="primary" onClick={() => router.back()}>
          Go Back
        </Button>

        <Button variant="contained" color="primary" onClick={() => router.push("/")}>
          Go to Home
        </Button>
      </FlexBox>
    </FlexRowCenter>
  );
}
