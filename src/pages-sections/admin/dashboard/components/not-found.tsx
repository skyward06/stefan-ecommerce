import Box from "@mui/material/Box";

export default function DataNotFound() {
  return (
    <Box
      m={1}
      display="flex"
      fontSize={18}
      minHeight={300}
      fontWeight={500}
      borderRadius={2}
      bgcolor="grey.100"
      alignItems="center"
      justifyContent="center">
      Data Not Found!
    </Box>
  );
}
