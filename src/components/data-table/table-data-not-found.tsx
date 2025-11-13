import { useRouter } from "next/navigation";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import Typography from "@mui/material/Typography";
import FlexBox from "components/flex-box/flex-box";
import Button from "@mui/material/Button";

export function TableDataNotFound() {
  const router = useRouter();

  return (
    <TableRow>
      <TableCell colSpan={77}>
        <FlexBox
          m={1}
          gap={2}
          minHeight={300}
          borderRadius={2}
          bgcolor="grey.200"
          alignItems="center"
          justifyContent="center"
          flexDirection="column"
        >
          <Typography variant="h3">Data Not Found!</Typography>

          <Button
            disableElevation
            variant="contained"
            color="primary"
            onClick={() => router.back()}
          >
            Go Back
          </Button>
        </FlexBox>
      </TableCell>
    </TableRow>
  );
}
