import Typography from "@mui/material/Typography";
import PageForm from "../page-form";

export function PageCreatePageView() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create New Page
      </Typography>

      <PageForm />
    </div>
  );
}
