import Typography from "@mui/material/Typography";
import ServiceForm from "../components/service-form";

export function ServiceCreatePageView() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create Service
      </Typography>

      <ServiceForm />
    </div>
  );
}
