import { TECHNOLOGY } from "@/lib/site";
import { TechBackground } from "@/components/site/TechBackground";
import { ArrowRight, Network, TrendingUp } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { SectionHead } from "@/components/site/Sections";

// Stable anchors and capability groups can also support the future Solutions menu.
export const BUSINESS_PILLARS = [
  {
    id: "technology",
    name: "Technology",
    title: TECHNOLOGY.title,
    description: TECHNOLOGY.description,
    keywords: ["Software", "IA & Automatización", "Datos", "Cloud", "Ciberseguridad", "Seguridad física", "Managed IT", "Consultoría"],
    serviceAnchor: "technology-solutions",
    icon: Network,
  },
  {
    id: "growth",
    name: "Growth",
    title: "Estrategia para que tu empresa crezca.",
    description: "Conectamos marketing, contenido, publicidad y tecnología para generar visibilidad, oportunidades y mejores procesos comerciales.",
    keywords: ["Estrategia", "Contenido", "Publicidad", "Leads", "Analítica"],
    serviceAnchor: "marketing",
    icon: TrendingUp,
  },
] as const;

export function BusinessPillars() {
  return (
    <section id="capacidades" aria-labelledby="capabilities-title" className="tech-section scroll-mt-24 border-t bg-surface py-20 md:py-28">
      <TechBackground variant="dots" />
      <div className="container-x">
        <SectionHead
          eyebrow="Una empresa. Dos capacidades complementarias."
          title={<span id="capabilities-title">Un socio para la operación y el crecimiento de tu empresa.</span>}
          text="Combinamos tecnología, estrategia y ejecución para resolver problemas reales y acompañar el crecimiento de las empresas."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {BUSINESS_PILLARS.map((pillar) => (
            <article key={pillar.id} id={pillar.id} aria-labelledby={`${pillar.id}-title`} className="flex min-w-0 scroll-mt-24 flex-col rounded-xl border bg-card p-6 sm:p-9 lg:p-10">
              <div className="flex items-center gap-3 text-primary">
                <pillar.icon className="size-6 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                <p className="eyebrow">Fraxler {pillar.name}</p>
              </div>
              <h3 id={`${pillar.id}-title`} className="mt-6 max-w-lg text-2xl font-semibold leading-tight sm:text-3xl">{pillar.title}</h3>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">{pillar.description}</p>
              <ul aria-label={`Capacidades de ${pillar.name}`} className="mt-7 flex flex-wrap gap-2">
                {pillar.keywords.map((keyword) => <li key={keyword} className="rounded-full border px-3 py-1.5 text-sm text-muted-foreground">{keyword}</li>)}
              </ul>
              <div className="mt-auto pt-8">
                <Link to={pillar.id === "growth" ? "/soluciones" : "/servicios"} hash={pillar.id === "growth" ? "growth" : pillar.serviceAnchor} className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary hover:underline">
                  Explorar soluciones de {pillar.name} <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
