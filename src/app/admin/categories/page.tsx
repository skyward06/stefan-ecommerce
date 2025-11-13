import { CategoriesPageView } from "pages-sections/admin/categories/page-view";
import { constructMetadata } from "lib/metadata";
import { getCategories, getCategoriesCount } from "services/categories";

export async function generateMetadata() {
  return constructMetadata({
    title: "Categories",
    canonicalUrlRelative: "/admin/categories"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Categories({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const categoriesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [categories, categoriesCount] = await Promise.all([
    getCategories(pageNumber, categoriesPerPage, query),
    getCategoriesCount(query)
  ]);

  return (
    <CategoriesPageView
      categories={categories}
      totalPages={Math.ceil(categoriesCount / categoriesPerPage)}
    />
  );
}
