import Link from "next/link";
import Box from "@mui/material/Box";
import apiClient from "lib/api";

interface Breadcrumb {
  id: string;
  name: string;
  slug: string;
  isCurrent: boolean;
}

export default async function Breadcrumbs({ categoryId }: { categoryId: string }) {
  const breadcrumbs = await apiClient.post<Breadcrumb[]>("/categories/breadcrumbs", {
    categoryId
  });

  return (
    <Box
      sx={{
        px: 4,
        py: 2,
        gap: 1,
        display: "flex",
        alignItems: "center",
        fontSize: 16
      }}
    >
      <Link href="/">Home / </Link>
      {breadcrumbs.data.map((breadcrumb) => {
        return (
          <Link key={breadcrumb.id} href={`/categories/${breadcrumb.slug}`}>
            {breadcrumb.name} {breadcrumb.isCurrent ? "" : " / "}
          </Link>
        );
      })}
    </Box>
  );
}
