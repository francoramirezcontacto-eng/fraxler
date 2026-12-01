import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getService, serviceLink, type Service } from "@/lib/services";
import { CONTACT } from "@/lib/site";
import type { ServiceDetail } from "@/lib/technology-details";
import { SectionHead } from "./Sections";
import { TechBackground } from "./TechBackground";
import { GrowthTechnologyBridge } from "./GrowthTechnologyBridge";

type PublishedService = Service & { detail: ServiceDetail };

function ServiceHero({ service }: { service: PublishedService }) {
  return (
    <section className="tech-section border-b">
      <TechBackground
        variant={
          service.category === "growth" || service.slug === "ia-automatizacion"
            ? "waves"
            : "circuits"
        }
      />
      <div className="container-x py-14 md:py-20">
        <nav
          aria-label="Ruta de navegación"
          className="mb-10 flex flex-wrap items-center gap-2 text-sm text-muted-foreground"
        >
          <Link to="/soluciones" className="hover:text-primary">
            Soluciones
          </Link>
          <span aria-hidden>/</span>
          <span aria-current="page">{service.title}</span>
        </nav>
        <div className="max-w-5xl">
          <p className="eyebrow flex items-center gap-3">
            <service.icon className="size-5 shrink-0" aria-hidden />
            {service.category === "growth" ? "FRAXLER GROWTH" : "FRAXLER TECHNOLOGY"}
          </p>
          <h1
            className={`mt-5 bg-transparent text-balance text-4xl font-bold leading-[1.1] text-foreground shadow-none md:text-6xl ${service.slug === "managed-it" ? "max-w-[24ch]" : "max-w-5xl"}`}
          >
            {service.slug === "managed-it" ? (
              <>
                Tu tecnología, acompañada <br className="hidden md:block" />
                de forma continua.
              </>
            ) : (
              service.detail.headline
            )}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {service.detail.description}
          </p>
          <Button
            asChild
            size="lg"
            className="mt-8 h-auto min-h-12 max-w-full whitespace-normal py-3 text-center"
          >
            <Link to="/contacto">
              <span className="min-w-0">{service.detail.cta.label}</span>{" "}
              <ArrowRight className="size-4 shrink-0" aria-hidden />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function ServiceAudience({ detail }: { detail: ServiceDetail }) {
  return (
    <aside aria-labelledby="service-audience-heading" className="mt-12 border-t pt-10">
      <p className="eyebrow">Para quién es</p>
      <h2
        id="service-audience-heading"
        className="mt-3 max-w-3xl text-balance text-2xl font-semibold md:text-3xl"
      >
        Esta solución puede tener sentido si…
      </h2>
      <ul className="mt-6 grid gap-x-10 gap-y-4 md:grid-cols-2">
        {detail.audience.map((item) => (
          <li
            key={item}
            className="flex min-w-0 items-start gap-3 text-sm leading-relaxed text-muted-foreground"
          >
            <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
            <span className="min-w-0">{item}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

function ServiceProblem({
  detail,
  emphasizeNote,
}: {
  detail: ServiceDetail;
  emphasizeNote: boolean;
}) {
  return (
    <section className="container-x py-16 md:py-24">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
        <SectionHead eyebrow="El desafío" title={detail.problemTitle} />
        <div>
          <p className="text-lg leading-relaxed text-muted-foreground">{detail.problem}</p>
          <ul className="mt-7 space-y-4">
            {detail.symptoms.map((symptom) => (
              <li key={symptom} className="flex gap-3 border-b pb-4 text-sm">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" aria-hidden />
                {symptom}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {detail.comparison && (
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {detail.comparison.map((item, index) => (
            <div
              key={item.title}
              className={`border-l-2 p-6 ${index ? "border-primary bg-primary/5" : "border-border bg-surface"}`}
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{item.description}</p>
              {item.items && (
                <ul className="mt-5 space-y-3 text-sm leading-relaxed text-muted-foreground">
                  {item.items.map((entry) => (
                    <li key={entry} className="flex gap-3">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      {entry}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      )}
      {detail.note && (
        <aside
          className={`mt-12 rounded-xl border border-primary/30 bg-primary/5 p-7 md:p-10 ${emphasizeNote ? "border-l-4 border-l-primary" : ""}`}
        >
          {emphasizeNote && (
            <p className="eyebrow mb-3">Primero el proceso, después la tecnología</p>
          )}
          <h2
            className={
              emphasizeNote
                ? "text-balance text-3xl font-bold md:text-4xl"
                : "text-2xl font-semibold"
            }
          >
            {detail.note.title}
          </h2>
          <p className="mt-4 max-w-4xl leading-relaxed text-muted-foreground">
            {detail.note.description}
          </p>
        </aside>
      )}
      <ServiceAudience detail={detail} />
    </section>
  );
}

function ServiceCapabilities({ detail, isGrowth }: { detail: ServiceDetail; isGrowth: boolean }) {
  return (
    <section className="tech-section bg-surface py-16 md:py-20">
      <TechBackground variant="dots" />
      <div className="container-x">
        <SectionHead
          eyebrow="Qué hacemos"
          title={
            isGrowth
              ? "Capacidades para conectar marketing y ventas."
              : "Capacidades al servicio de tu operación."
          }
        />
        <ul className="mt-10 grid gap-x-12 md:grid-cols-2">
          {detail.capabilities.map((item) => (
            <li key={item} className="flex items-start gap-4 border-b py-5">
              <Check className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <span className="font-medium">{item}</span>
            </li>
          ))}
        </ul>
        {detail.feature && (
          <div className="mt-12 grid gap-8 border-t border-primary/30 pt-10 lg:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold">{detail.feature.title}</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                {detail.feature.description}
              </p>
            </div>
            <ol className="space-y-4">
              {detail.feature.items.map((item, index) => (
                <li key={item} className="flex gap-4 text-sm leading-relaxed">
                  <span className="font-display text-primary">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        )}
      </div>
    </section>
  );
}

function ServiceUseCases({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHead
        eyebrow="Aplicaciones posibles"
        title="Del proceso a una solución concreta."
        text="Estos son ejemplos de aplicación, no proyectos realizados. Su alcance se evalúa según las necesidades y herramientas de cada empresa."
      />
      <div
        className={
          detail.useCaseLayout === "grid" ? "mt-12 grid gap-8 md:grid-cols-2" : "mt-12 space-y-8"
        }
      >
        {detail.useCases.map((item, index) => (
          <article key={item.title} className="border-t pt-7">
            <div
              className={
                detail.useCaseLayout === "grid"
                  ? "grid gap-3"
                  : "grid gap-3 md:grid-cols-[3rem_1fr_1.5fr] md:gap-6"
              }
            >
              <span className="font-display text-primary" aria-hidden>
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="leading-relaxed text-muted-foreground">{item.description}</p>
            </div>
            {item.steps && (
              <ol
                aria-label={`Flujo de ejemplo: ${item.title}`}
                className={`mt-6 flex flex-col gap-3 rounded-xl border bg-card p-5 ${item.steps.length > 6 ? "xl:flex-row xl:items-stretch" : "lg:flex-row lg:items-stretch"}`}
              >
                {item.steps.map((step, i, all) => (
                  <li
                    key={step}
                    className={`flex min-w-0 flex-1 flex-col gap-3 ${all.length > 6 ? "xl:flex-row xl:items-center" : "lg:flex-row lg:items-center"}`}
                  >
                    <span className="flex-1 text-sm leading-relaxed">{step}</span>
                    {i < all.length - 1 && (
                      <ArrowRight
                        className={`size-4 shrink-0 rotate-90 text-primary ${all.length > 6 ? "xl:rotate-0" : "lg:rotate-0"}`}
                        aria-hidden
                      />
                    )}
                  </li>
                ))}
              </ol>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function ServiceProcess({ service }: { service: PublishedService }) {
  return (
    <section className="tech-section bg-surface py-16 md:py-24">
      <TechBackground variant="circuits" />
      <div className="container-x">
        <SectionHead
          eyebrow="Cómo trabajamos"
          title={
            service.slug === "ia-automatizacion"
              ? "Diagnóstico de oportunidades de IA"
              : "Un recorrido definido junto a tu equipo."
          }
        />
        <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {service.detail.process.map((step, index) => (
            <li key={step.title} className="relative border-l-2 border-primary/40 pl-6">
              <span
                className="absolute -left-[5px] top-0 size-2 rounded-full bg-primary"
                aria-hidden
              />
              <p className="text-sm text-primary">{String(index + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function RelatedServices({ detail, isGrowth }: { detail: ServiceDetail; isGrowth: boolean }) {
  return (
    <section className="container-x py-16 md:py-24">
      <SectionHead
        eyebrow="Conectamos capacidades"
        title="Una solución puede ser el siguiente paso."
      />
      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {detail.relatedServices.map((slug) => {
          const service = getService(slug);
          return service ? (
            <Link
              key={slug}
              {...serviceLink(service)}
              className="group flex items-center gap-4 rounded-xl border bg-card p-6 transition-colors hover:border-primary/50"
            >
              <service.icon className="size-6 shrink-0 text-primary" aria-hidden />
              <span className="flex-1 font-semibold">{service.title}</span>
              <ArrowRight
                className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-1"
                aria-hidden
              />
            </Link>
          ) : null;
        })}
      </div>
      <div className="mt-10 flex flex-col gap-3 border-t pt-7 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-muted-foreground">
          {isGrowth
            ? "Growth adaptable a distintos sectores."
            : "Aplicable a empresas de distintos sectores."}
        </p>
        <Link to="/industrias" className="inline-flex items-center gap-2 text-primary">
          Explorar industrias <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}

function ServiceCTA({ detail }: { detail: ServiceDetail }) {
  return (
    <section className="tech-section bg-navy py-16 md:py-24">
      <TechBackground variant="waves" />
      <div className="container-x">
        <div className="max-w-4xl">
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">{detail.cta.title}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            {detail.cta.description}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
            <Button
              asChild
              size="lg"
              className="h-auto min-h-12 max-w-full whitespace-normal py-3 text-center"
            >
              <Link to="/contacto">{detail.cta.label}</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outlineDark"
              className="h-auto min-h-12 whitespace-normal py-3"
            >
              <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="size-4 shrink-0" aria-hidden />
                Hablar por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicePage({ service }: { service: PublishedService }) {
  return (
    <>
      <ServiceHero service={service} />
      <ServiceProblem
        detail={service.detail}
        emphasizeNote={service.slug === "ia-automatizacion"}
      />
      <ServiceCapabilities detail={service.detail} isGrowth={service.category === "growth"} />
      <ServiceUseCases detail={service.detail} />
      <ServiceProcess service={service} />
      {service.category === "growth" && <GrowthTechnologyBridge />}
      <RelatedServices detail={service.detail} isGrowth={service.category === "growth"} />
      <ServiceCTA detail={service.detail} />
    </>
  );
}
