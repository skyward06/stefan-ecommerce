import { Suspense } from "react";
import Grid from "@mui/material/Grid";
import Container from "@mui/material/Container";

import About from "./components/about";
import Contact from "./components/contact";
import FooterInfo from "./components/footer-info";
import CustomerCare from "./components/customer-care";
import SocialLinks from "./components/social-links";
import { StyledFooter } from "./styles";

export default function Footer() {
  return (
    <StyledFooter>
      <Container>
        <Grid container spacing={3}>
          <Grid size={{ lg: 4, sm: 6, xs: 12 }}>
            <Suspense>
              <FooterInfo />
            </Suspense>
          </Grid>

          <Grid size={{ lg: 2, sm: 6, xs: 12 }}>
            <Suspense>
              <About />
            </Suspense>
          </Grid>

          <Grid size={{ lg: 3, sm: 6, xs: 12 }}>
            <Suspense>
              <CustomerCare />
            </Suspense>
          </Grid>

          <Grid size={{ lg: 3, sm: 6, xs: 12 }}>
            <Suspense>
              <Contact />
            </Suspense>

            <Suspense>
              <SocialLinks />
            </Suspense>
          </Grid>
        </Grid>
      </Container>
    </StyledFooter>
  );
}
