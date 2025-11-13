import Typography from "@mui/material/Typography";
import ManufacturerForm from "../manufacturer-form";
import Manufacturer from "models/Manufacturer.model";

interface Props {
  manufacturer: Manufacturer;
}

export function EditManufacturerPageView({ manufacturer }: Props) {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Edit Brand
      </Typography>

      <ManufacturerForm manufacturer={manufacturer} />
    </div>
  );
}
