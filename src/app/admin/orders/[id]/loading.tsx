import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import Stack from "@mui/material/Stack";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import { FlexBetween, FlexBox } from "components/flex-box";

export default function OrderDetailsLoading() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" mb={2}>
        Order Details
      </Typography>

      <Card>
        <FlexBetween px={3} py={2} gap={12}>
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
        </FlexBetween>

        <Box px={3}>
          <Skeleton animation="wave" variant="text" height={80} width="100%" />
        </Box>

        {[1, 2, 3].map((x) => (
          <FlexBetween p={2} gap={12} key={x}>
            <FlexBox gap={2.5} alignItems="center">
              <Skeleton animation="wave" variant="rounded" width={50} height={50} />

              <Box width={200}>
                <Skeleton animation="wave" variant="text" width="100%" />
                <Skeleton animation="wave" variant="text" width="100%" />
              </Box>
            </FlexBox>

            <Skeleton animation="wave" variant="text" width="100%" />

            <Skeleton animation="wave" variant="text" width="100%" />
          </FlexBetween>
        ))}
      </Card>

      <Stack direction="row" mt={3} spacing={3}>
        <Card className="p-2" sx={{ width: "100%" }}>
          <Stack mb={2}>
            <Skeleton animation="wave" variant="text" width="40%" />
            <Skeleton animation="wave" variant="text" width="50%" />
          </Stack>

          <Skeleton animation="wave" variant="text" width="40%" />
          <Skeleton animation="wave" variant="text" width="60%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="30%" />
        </Card>

        <Card className="p-2" sx={{ width: "100%" }}>
          <Stack mb={2}>
            <Skeleton animation="wave" variant="text" width="40%" />
            <Skeleton animation="wave" variant="text" width="100%" />
          </Stack>

          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="100%" />
          <Skeleton animation="wave" variant="text" width="50%" />
        </Card>
      </Stack>
    </div>
  );
}
