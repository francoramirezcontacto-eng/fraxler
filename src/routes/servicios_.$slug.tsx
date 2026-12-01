import { createFileRoute, notFound } from "@tanstack/react-router";
import { getService } from "@/lib/services";
import { pageSeo } from "@/lib/seo";
import { ServicePage } from "@/components/site/ServicePage";

export const Route = createFileRoute("/servicios_/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service?.detail) throw notFound();
    return { slug: service.slug };
  },
  head: ({ loaderData }) => {
    const service = loaderData && getService(loaderData.slug);
    return service
      ? pageSeo(`/servicios/${service.slug}`, service.seo.title, service.seo.description)
      : {};
  },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug);
  if (!service?.detail) throw notFound();
  return <ServicePage service={{ ...service, detail: service.detail }} />;
}
