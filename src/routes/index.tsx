import { TechnologySection } from "@/components/site/TechnologySection";
import { GROWTH_SOLUTIONS } from "@/lib/site";
import { TechBackground } from "@/components/site/TechBackground";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NeuralBackground } from "@/components/site/NeuralBackground";
import infra from "@/assets/infra.jpg";
import { SectionHead, SolutionsGrid, ProcessSection, FlowSection, SectorsSection, FinalCta } from "@/components/site/Sections";
import { ProjectsGrid } from "@/components/site/Projects";
import { BusinessPillars } from "@/components/site/BusinessPillars";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fraxler · Soluciones tecnológicas y marketing en Puerto Montt" },
      { name: "description", content: "Empresa de tecnología en Puerto Montt: software, automatización, infraestructura, soporte TI, marketing digital y producción audiovisual." },
      { property: "og:title", content: "Fraxler · Tecnología para operar. Estrategia para crecer." },
      { property: "og:description", content: "Ayudamos a empresas a mejorar su operación y crecer mediante tecnología y herramientas digitales." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="neural-hero relative isolate flex min-h-[min(850px,calc(100svh-80px))] items-center overflow-hidden">
        <NeuralBackground />
        <div className="hero-vignette pointer-events-none absolute inset-0" />
        <div className="container-x relative py-24 text-center md:py-32">
          <p className="eyebrow hero-eyebrow">Fraxler · Tecnología & Marketing</p>
          <h1 className="mx-auto mt-8 max-w-6xl text-[clamp(2.6rem,6.6vw,6.5rem)] font-bold leading-[1.04] tracking-tight">
            Tecnología para operar.<br />
            <span className="text-primary">Estrategia para crecer.</span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            En Fraxler ayudamos a empresas a mejorar su operación y crecer mediante tecnología y herramientas digitales. Trabajamos desde sus procesos, sistemas e infraestructura hasta su presencia digital, publicidad y captación de clientes.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
            <Button asChild size="lg" className="h-14 px-8 text-base"><Link to="/contacto">Cuéntanos tu proyecto <ArrowRight /></Link></Button>
            <Button asChild size="lg" variant="outline" className="min-h-14 h-auto whitespace-normal px-6 py-3 text-base sm:px-8"><a href="#capacidades">Conoce nuestras soluciones</a></Button>
          </div>
          <a href="#capacidades" className="mt-16 inline-flex flex-col items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground transition-colors hover:text-primary">
            Explora nuestras soluciones <span aria-hidden="true" className="text-xl">↓</span>
          </a>
        </div>
      </section>
      <BusinessPillars />
      <section className="border-y bg-navy py-8 text-navy-foreground">
        <div className="container-x flex flex-col justify-between gap-2 md:flex-row md:items-center">
          <p className="font-display text-xl font-semibold md:text-2xl">No vendemos herramientas. <span className="text-primary">Resolvemos problemas.</span></p>
          <p className="text-sm text-navy-muted">Operación interna · Crecimiento comercial</p>
        </div>
      </section>

      <section id="soluciones" className="tech-section scroll-mt-24 py-20 md:py-28">
        <TechBackground variant="circuits" />
        <div className="container-x">
          <TechnologySection />
          <div className="mt-16">
            <SectionHead eyebrow="Fraxler Growth" title="Estrategia para que tu empresa crezca." />
            <div className="mt-10"><SolutionsGrid solutions={GROWTH_SOLUTIONS} /></div>
          </div>
        </div>
      </section>

      <section className="tech-section pb-20 md:pb-28">
        <TechBackground variant="waves" />
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <img src={infra} alt="Técnico instalando un switch de red en un rack" width={1280} height={960} loading="lazy"
            className="aspect-[4/3] w-full rounded-xl object-cover" />
          <div>
            <SectionHead eyebrow="Nuestro enfoque" title={<>No partimos por la tecnología.<br />Partimos por <span className="text-primary">tu necesidad.</span></>}
              text="Antes de recomendar una solución, buscamos entender cómo funciona tu empresa, cuáles son sus problemas, oportunidades y objetivos. Después definimos qué combinación de herramientas tiene sentido." />
            <p className="mt-5 text-muted-foreground">Puede ser software. Puede ser marketing. Puede ser automatización. Puede ser infraestructura. O puede ser una combinación.</p>
            <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border bg-border">
              {["Entendemos", "Analizamos", "Proponemos", "Implementamos"].map((c, i) => (
                <div key={c} className="bg-card p-5">
                  <dt className="text-xs font-semibold text-muted-foreground">0{i + 1}</dt>
                  <dd className="mt-1 font-display text-lg font-semibold">{c}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <ProcessSection />
      <FlowSection />

      <section className="tech-section bg-surface py-20 md:py-28">
        <TechBackground variant="dots" />
        <div className="container-x">
          <SectionHead eyebrow="Proyectos" title={<>Proyectos reales.<br />Soluciones reales.</>} />
          <div className="mt-12"><ProjectsGrid /></div>
        </div>
      </section>

      <SectorsSection />
      <FinalCta />
    </>
  );
}
