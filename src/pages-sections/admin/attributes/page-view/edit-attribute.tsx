import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import AttributeForm from "../attribute-form";
import AttributeValues from "../attribute-values";
import { Attribute } from "../type";

export function EditAttributePageView({ attribute }: { attribute: Attribute }) {
  return (
    <div className="mt-2 mb-2">
      <Grid container spacing={3}>
        <Grid size={{ md: 6, xs: 12 }}>
          <Typography variant="h3" sx={{ mb: 2 }}>
            Edit Attribute
          </Typography>

          <AttributeForm attribute={attribute} />
        </Grid>

        <Grid size={{ md: 6, xs: 12 }}>
          <Typography variant="h3" sx={{ mb: 2 }}>
            {attribute.name} Values
          </Typography>

          <AttributeValues id={attribute.id} values={attribute.values} />
        </Grid>
      </Grid>
    </div>
  );
}
