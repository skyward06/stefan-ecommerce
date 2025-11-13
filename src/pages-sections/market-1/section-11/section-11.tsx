import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import LazyImage from "components/LazyImage";
import { StyledFab, StyledCard } from "./styles";
import { getLatest4Services } from "services/services";

export default async function Section11() {
  const services = await getLatest4Services();
  if (!services) return null;

  return (
    <Container className="mb-5">
      <Grid container spacing={3}>
        {services.map(({ icon, title, description, id }) => (
          <Grid size={{ lg: 3, sm: 6, xs: 12 }} key={id}>
            <StyledCard>
              <StyledFab>
                <div>
                  {icon && (
                    <LazyImage
                      fill
                      alt={title}
                      src={icon}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  )}
                </div>
              </StyledFab>

              <h4>{title}</h4>
              <p>{description}</p>
            </StyledCard>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
