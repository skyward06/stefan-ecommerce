import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

export default function NotFoundView() {
  return (
    <Container className="mt-2 mb-2">
      <Box
        m={2}
        minHeight={500}
        fontWeight={700}
        borderRadius={2}
        display="flex"
        bgcolor="grey.200"
        alignItems="center"
        justifyContent="center">
        <Typography fontSize={27} fontWeight={700}>
          You cart is empty!
        </Typography>
      </Box>
    </Container>
  );
}
