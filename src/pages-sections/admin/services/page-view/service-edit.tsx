import Typography from "@mui/material/Typography";

import ServiceForm from "../components/service-form";
import Service from "models/Service.model";

export function ServiceEditPageView({ service }: { service: Service }) {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Service
      </Typography>

      <ServiceForm service={service} />
    </div>
  );
}
