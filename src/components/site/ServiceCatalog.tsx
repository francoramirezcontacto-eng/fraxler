import { Link } from "@tanstack/react-router";
import { ArrowRight, ChevronDown } from "lucide-react";
import { serviceGroups, serviceLink, type Service } from "@/lib/services";
import { SectionHead } from "./Sections";
import { TechBackground } from "./TechBackground";

function ServiceCard({ service }: { service: Service }) {
  return (
    <article
      id={service.slug}
      className="flex min-w-0 scroll-mt-32 flex-col rounded-xl border bg-card p-6 transition-colors hover:border-primary/50"
    >
      <service.icon className="size-6 text-primary" strokeWidth={1.75} aria-hidden />
      <h3 className="mt-5 text-xl font-semibold">{service.title}</h3>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {service.shortDescription}
      </p>
      <p className="mt-4 text-xs leading-relaxed text-primary">{service.keywords.join(" · ")}</p>
      {service.detail ? (
        <Link
          {...serviceLink(service)}
          className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-primary"
        >
          Conocer solución<span className="sr-only">: {service.title}</span>
          <ArrowRight className="size-4 shrink-0" aria-hidden />
        </Link>
      ) : (
        <details className="group mt-auto pt-6">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-medium text-primary [&::-webkit-details-marker]:hidden">
            <span>
              Conocer solución<span className="sr-only">: {service.title}</span>
            </span>
            <ChevronDown
              className="size-4 shrink-0 transition-transform group-open:rotate-180"
              aria-hidden
            />
          </summary>
          <div className="mt-5 border-t pt-4">
            <p className="text-sm font-semibold">Cómo podemos ayudarte</p>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              {service.capabilities.map((capability) => (
                <li key={capability} className="flex gap-2">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" aria-hidden />
                  {capability}
                </li>
              ))}
            </ul>
            <Link
              to="/contacto"
              className="mt-5 inline-flex items-center gap-2 text-sm text-primary"
            >
              Conversemos sobre tu necesidad <ArrowRight className="size-4 shrink-0" aria-hidden />
            </Link>
          </div>
        </details>
      )}
    </article>
  );
}

export function ServiceCatalog() {
  return (
    <>
      {serviceGroups.map((group, index) => (
        <section
          key={group.id}
          id={group.id}
          aria-labelledby={`${group.id}-heading`}
          className={`tech-section scroll-mt-28 py-16 md:py-24 ${index ? "bg-surface" : ""}`}
        >
          <TechBackground variant={index ? "waves" : "dots"} />
          <div className="container-x">
            <div id={`${group.id}-heading`}>
              <SectionHead eyebrow={group.title} title={group.description} />
            </div>
            <div className="mt-10 grid items-start gap-5 md:grid-cols-2 xl:grid-cols-3">
              {group.services.map((service) => (
                <ServiceCard key={service.slug} service={service} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
