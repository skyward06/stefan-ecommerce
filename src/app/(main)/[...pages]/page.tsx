import type { Metadata } from "next";
import { notFound } from "next/navigation";

import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";

import { constructMetadata } from "lib/metadata";
import { getPage } from "services/pages";
import HtmlRenderer from "components/HtmlRenderer";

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

      <HtmlRenderer html={pageData.content} />
    </Container>
  );
}
