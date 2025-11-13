import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import AttributeForm from "../attribute-form";

export function CreateAttributePageView() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" sx={{ mb: 2 }}>
        Create Attribute
      </Typography>

      <Grid container>
        <Grid size={{ md: 6, xs: 12 }}>
          <AttributeForm />
        </Grid>
      </Grid>
    </div>
  );
}
