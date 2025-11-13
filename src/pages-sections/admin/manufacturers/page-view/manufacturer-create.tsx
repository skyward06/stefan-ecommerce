import Typography from "@mui/material/Typography";
import ManufacturerForm from "../manufacturer-form";

export function CreateManufacturerPageView() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create New Manufacturer
      </Typography>

      <ManufacturerForm />
    </div>
  );
}
