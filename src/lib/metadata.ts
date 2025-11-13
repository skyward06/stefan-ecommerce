import type { Metadata } from "next";

import { parseJson } from "./helpers";
import { appConfig } from "utils/config";
import { SETTINGS } from "utils/constants";
import { getGeneralSetting, getSetting } from "services/settings";
import { SeoSetting } from "models/Setting.model";

type Images = Array<{ url: string; width?: number; height?: number; alt?: string }>;

interface ConstructMetadataOptions {
  title?: string | null;
  description?: string | null;
  keywords?: string | null;
  canonicalUrlRelative?: string;
  openGraph?: {
    images?: Images;
    title?: string;
    url?: string;
    siteName?: string;
    description?: string;
  };
}

function buildTitle(pageTitle: string | null, siteTitle: string | null): string {
  if (!pageTitle || pageTitle.trim() === "") {
    return siteTitle || "";
  }

  if (!siteTitle || siteTitle.trim() === "") {
    return pageTitle;
  }

  if (pageTitle.toLowerCase().includes(siteTitle.toLowerCase())) {
    return pageTitle;
  }

  return `${pageTitle} | ${siteTitle}`;
}

function normalizeOpenGraphImages(
  providedImages?: Images,
  fallbackImage?: string | null
): Images | undefined {
  // Use provided images if available
  if (providedImages && providedImages.length > 0) {
    return providedImages;
  }

  // Fallback to general setting image
  if (fallbackImage) {
    return [
      {
        url: fallbackImage,
        width: 1200,
        height: 630,
        alt: "Default Open Graph Image"
      }
    ];
  }

  return undefined;
}

export async function constructMetadata({
  title,
  keywords,
  openGraph,
  description,
  canonicalUrlRelative
}: ConstructMetadataOptions): Promise<Metadata> {
  const [generalSetting, seoSettings] = await Promise.all([
    getGeneralSetting(),
    getSetting(SETTINGS.seo)
  ]);

  let seoValues: SeoSetting | null = null;

  try {
    seoValues = parseJson<SeoSetting>(seoSettings?.value);
  } catch (error) {
    console.warn("Failed to parse SEO settings:", error);
  }

  const titleText = title || seoValues?.title || generalSetting?.siteName || "";

  const descriptionText = description || seoValues?.description || "";

  const keywordsText = keywords || "";

  const siteName = generalSetting?.siteName || "";

  const images = normalizeOpenGraphImages(
    openGraph?.images,
    generalSetting?.openGraphImage
  );

  const metadata: Metadata = {
    title: buildTitle(title!, seoValues?.title || siteName),
    description: descriptionText,
    keywords: keywordsText
  };

  // Provide author if it is set in the SEO settings
  if (seoValues?.author) {
    metadata.creator = seoValues.author;
    metadata.authors = [{ name: seoValues.author, url: appConfig.domainUrl }];
  }

  // Provide canonical URL if it is set
  if (canonicalUrlRelative) {
    metadata.alternates = {
      canonical: `${appConfig.domainUrl}${canonicalUrlRelative}`
    };
  }

  // Provide Open Graph metadata if it is set
  if (images && images.length > 0) {
    const ogTitle = openGraph?.title || titleText;

    const ogDescription = openGraph?.description || descriptionText;

    const ogUrl =
      openGraph?.url || `${appConfig.domainUrl}${canonicalUrlRelative || "/"}`;

    metadata.openGraph = {
      images,
      type: "website",
      locale: "en_US",
      url: ogUrl,
      title: ogTitle,
      description: ogDescription,
      siteName: openGraph?.siteName || siteName
    };

    // Provide Twitter metadata if it is set
    metadata.twitter = {
      images,
      title: ogTitle,
      description: ogDescription,
      card: "summary_large_image"
    };
  }

  // Provide favicon if it is set
  if (generalSetting?.favicon) {
    metadata.icons = generalSetting.favicon;
  }

  return metadata;
}
