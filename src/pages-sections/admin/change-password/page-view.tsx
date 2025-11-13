import Card from "@mui/material/Card";
import Typography from "@mui/material/Typography";
import { ChangePasswordForm } from "./change-password-form";
import Container from "@mui/material/Container";

export function ChangePasswordPageView() {
  return (
    <Container maxWidth="md" className="pt-2 pb-2">
      <Typography variant="h3" mb={2}>
        Change Password
      </Typography>

      <Card className="p-2">
        <ChangePasswordForm />
      </Card>
    </Container>
  );
}
