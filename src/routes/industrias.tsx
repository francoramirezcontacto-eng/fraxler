import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { industries, industryGroups } from "@/lib/industries";
import { getService } from "@/lib/services";
import { pageSeo } from "@/lib/seo";
import { PageHero, SectionHead, FinalCta } from "@/components/site/Sections";
import { TechBackground } from "@/components/site/TechBackground";

export const Route = createFileRoute("/industrias")({
  head: () =>
    pageSeo(
      "/industrias",
      "Soluciones para distintos sectores empresariales | FRAXLER",
      "Capacidades tecnológicas y de crecimiento adaptables a empresas de distintos sectores, desde Puerto Montt y Los Lagos.",
    ),
  component: IndustriesPage,
});

function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industrias"
        title={
          <>
            Tecnología y crecimiento para{" "}
            <span className="text-primary">distintos tipos de empresa.</span>
          </>
        }
        text="Cada industria funciona de manera diferente. Adaptamos nuestras soluciones a sus procesos, operación y objetivos."
        background="dots"
      />
      <section className="container-x py-12">
        <h2 className="text-2xl font-semibold">
          Soluciones adaptables a distintos entornos empresariales.
        </h2>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">
          Podemos adaptar nuestras capacidades a empresas de distintos sectores. Partimos de sus
          necesidades y evaluamos qué soluciones tienen sentido para cada operación.
        </p>
        <nav aria-label="Grupos de industrias" className="mt-6 flex flex-wrap gap-3">
          {industryGroups.map((group) => (
            <Link
              key={group.id}
              to="/industrias"
              hash={group.id}
              className="rounded-full border px-4 py-3 text-sm hover:border-primary hover:text-primary"
            >
              {group.title} ↓
            </Link>
          ))}
        </nav>
      </section>
      {industryGroups.map((group, index) => (
        <section
          key={group.id}
          id={group.id}
          className={`tech-section scroll-mt-28 py-14 md:py-20 ${index % 2 === 0 ? "bg-surface" : ""}`}
        >
          <TechBackground variant={index % 2 === 0 ? "circuits" : "waves"} />
          <div className="container-x">
            <SectionHead title={group.title} text={group.description} />
            <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {industries
                .filter((industry) => industry.group === group.id)
                .map((industry) => (
                  <article
                    id={industry.slug}
                    key={industry.slug}
                    className={`min-w-0 scroll-mt-32 rounded-xl border bg-card p-6 ${industry.priority ? "border-primary/40 border-t-2" : ""}`}
                  >
                    <industry.icon className="size-6 text-primary" strokeWidth={1.75} aria-hidden />
                    <h3 className="mt-5 text-xl font-semibold">{industry.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {industry.description}
                    </p>
                    <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Soluciones aplicables
                    </p>
                    <ul className="mt-3 space-y-3">
                      {industry.solutions.map((slug) => {
                        const service = getService(slug);
                        return service ? (
                          <li key={slug}>
                            <Link
                              to="/soluciones"
                              hash={slug}
                              className="inline-flex items-start gap-2 text-sm text-primary hover:underline"
                            >
                              {service.title}
                              <ArrowUpRight className="mt-0.5 size-4 shrink-0" aria-hidden />
                            </Link>
                          </li>
                        ) : null;
                      })}
                    </ul>
                  </article>
                ))}
            </div>
          </div>
        </section>
      ))}
      <FinalCta />
    </>
  );
}
