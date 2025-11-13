import type { Metadata } from "next";
import { notFound } from "next/navigation";
import parse from "html-react-parser";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import GlobalStyles from "@mui/material/GlobalStyles";

import { constructMetadata } from "lib/metadata";
import { getPage } from "services/pages";

interface Props {
  params: Promise<{ pages: string[] }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pages } = await params;
  if (pages.length === 0) {
    notFound();
  }

  const pageData = await getPage(pages[0]);
  if (!pageData) {
    notFound();
  }

  return constructMetadata({
    title: pageData.seoTitle || pageData.title,
    description: pageData.seoDescription,
    keywords: pageData.metaKeywords,
    canonicalUrlRelative: `/${pageData.slug}`
  });
}

export default async function Page({ params }: Props) {
  const { pages } = await params;
  if (pages.length === 0) {
    notFound();
  }

  const pageData = await getPage(pages[0]);
  if (!pageData) {
    notFound();
  }

  return (
    <Container className="mt-2 mb-3" maxWidth="lg">
      <Typography variant="h1" fontWeight={700} sx={{ mb: 3 }}>
        {pageData.title}
      </Typography>

      <div>{parse(pageData.content)}</div>

      <GlobalStyles
        styles={{
          h1: { marginTop: 40, marginBottom: 8 },
          h2: { marginTop: 40, marginBottom: 8 },
          h3: { marginTop: 24, marginBottom: 8 },
          h4: { marginTop: 24, marginBottom: 8 },
          h5: { marginTop: 24, marginBottom: 8 },
          h6: { marginTop: 24, marginBottom: 8 },
          p: { lineHeight: 1.7 },
          ul: {
            paddingLeft: "1.5rem"
          },
          li: {
            lineHeight: 1.7,
            listStyleType: "disc",
            marginBottom: 8
          }
        }}
      />
    </Container>
  );
}
