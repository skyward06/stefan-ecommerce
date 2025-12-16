import Link from "next/link";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function EmptyView() {
  return (
    <Box
      gap={1}
      minHeight="400px"
      display="flex"
      alignItems="center"
      flexDirection="column"
      justifyContent="center"
      textAlign="center"
    >
      <Typography variant="h2" gutterBottom>
        No products found
      </Typography>

      <Typography variant="body1" fontSize={16} color="text.secondary" maxWidth="400px">
        We couldn&apos;t find any products matching your search criteria. Try adjusting
        your filters or search terms.
      </Typography>

      <Link href="/products" style={{ textDecoration: "none" }}>
        <Button
          disableElevation
          variant="contained"
          color="primary"
          size="large"
          sx={{ mt: 2 }}
        >
          Clear all filters
        </Button>
      </Link>
    </Box>
  );
}
