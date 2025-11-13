interface Page {
  id: string;
  slug: string;
  route: string;
  title: string;
  content: string;
  isPublished: boolean;
  seoTitle: string | null;
  seoDescription: string | null;
  metaKeywords: string | null;
}

export default Page;
