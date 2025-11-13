import Typography from "@mui/material/Typography";
import UserForm from "../components/user-form";

export function UserCreatePageView() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        User Create
      </Typography>

      <UserForm />
    </div>
  );
}
