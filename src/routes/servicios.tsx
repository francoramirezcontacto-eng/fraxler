import { TechnologySection } from "@/components/site/TechnologySection";
import { GROWTH_SOLUTIONS } from "@/lib/site";
import { createFileRoute } from "@tanstack/react-router";
import { PageHero, SectionHead, SolutionsGrid, ProcessSection, FlowSection, FinalCta } from "@/components/site/Sections";

export const Route = createFileRoute("/servicios")({
  head: () => ({
    meta: [
      { title: "Servicios · Software, TI, automatización y marketing | Fraxler" },
      { name: "description", content: "Software a medida, páginas web, automatización de procesos, soporte TI, redes, seguridad electrónica, marketing digital y producción audiovisual en Puerto Montt." },
      { property: "og:title", content: "Servicios de tecnología y marketing · Fraxler" },
      { property: "og:description", content: "Soluciones para cada etapa de tu negocio: operación interna y crecimiento comercial." },
    ],
  }),
  component: () => (
    <>
      <PageHero eyebrow="Servicios" title={<>Soluciones para cada etapa de <span className="text-primary">tu negocio.</span></>}
        text="Acompañamos a empresas desde sus procesos internos, sistemas e infraestructura, hasta su presencia digital, publicidad y captación de clientes." />
      <section className="py-16 md:py-24">
        <div className="container-x">
          <TechnologySection detailed />
          <div className="mt-16">
            <SectionHead eyebrow="Fraxler Growth" title="Estrategia para que tu empresa crezca." />
            <div className="mt-10"><SolutionsGrid solutions={GROWTH_SOLUTIONS} detailed /></div>
          </div>
        </div>
      </section>
      <FlowSection />
      <ProcessSection />
      <FinalCta />
    </>
  ),
});
