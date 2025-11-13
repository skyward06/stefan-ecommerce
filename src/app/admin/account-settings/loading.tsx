import Grid from "@mui/material/Grid";
import Card from "@mui/material/Card";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";

export default function AccountSettingLoading() {
  return (
    <div className="pt-2 pb-2">
      <Typography variant="h3" mb={2}>
        Account Setting
      </Typography>

      <Card className="p-2">
        <Grid container spacing={3}>
          <Grid size={12}>
            <Skeleton
              animation="wave"
              variant="rounded"
              width="100%"
              height={200}
            />
          </Grid>

          {[1, 2, 3, 4].map((item) => (
            <Grid size={{ md: 6, xs: 12 }} key={item}>
              <Skeleton
                animation="wave"
                variant="rounded"
                width="100%"
                height={50}
              />
            </Grid>
          ))}

          <Grid size={{ md: 6, xs: 12 }}>
            <Skeleton
              animation="wave"
              variant="rounded"
              width={150}
              height={50}
            />
          </Grid>
        </Grid>
      </Card>
    </div>
  );
}
