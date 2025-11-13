import { ServicesPageView } from "pages-sections/admin/services/page-view";
import { constructMetadata } from "lib/metadata";
import { getServices, getServicesCount } from "services/services";
import type Service from "models/Service.model";

export async function generateMetadata() {
  return constructMetadata({
    title: "Services",
    canonicalUrlRelative: "/admin/services"
  });
}

interface Props {
  searchParams: Promise<{ page: string; query: string }>;
}

export default async function Services({ searchParams }: Props) {
  const { page, query } = await searchParams;

  const servicesPerPage = 10;
  const pageNumber = Number(page) || 1;

  const [services, servicesCount] = await Promise.all([
    getServices({ query, page: pageNumber, take: servicesPerPage }),
    getServicesCount(query)
  ]);

  return (
    <ServicesPageView
      services={services as Service[]}
      totalPages={Math.ceil(servicesCount / servicesPerPage)}
    />
  );
}
