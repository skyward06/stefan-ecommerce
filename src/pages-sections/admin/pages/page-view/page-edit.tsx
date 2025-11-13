import Typography from "@mui/material/Typography";
import PageForm from "../page-form";
import Page from "models/Page.model";

export function PageEditPageView({ page }: { page: Page }) {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Page
      </Typography>

      <PageForm page={page} />
    </div>
  );
}
