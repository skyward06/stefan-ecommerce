import { Fragment, PropsWithChildren, Suspense } from "react";
import Box from "@mui/material/Box";

import Sticky from "components/sticky";
import Header from "components/header";
import Footer from "components/footer";
import Topbar from "components/topbar";
import Navbar from "components/navbar";
import SearchBox from "components/search-box";

export default function MainLayout({ children }: PropsWithChildren) {
  return (
    <Fragment>
      <Suspense>
        <Topbar />
      </Suspense>

      <Sticky fixedOn={0} scrollDistance={300}>
        <Header>
          <SearchBox />
        </Header>
      </Sticky>

      <Navbar />

      <Box minHeight="60dvh">{children}</Box>

      <Footer />
    </Fragment>
  );
}
