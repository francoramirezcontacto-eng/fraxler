import { createFileRoute } from "@tanstack/react-router";
import { PageHero, FinalCta } from "@/components/site/Sections";
import { ProjectsGrid } from "@/components/site/Projects";

export const Route = createFileRoute("/proyectos")({
  head: () => ({
    meta: [
      { title: "Proyectos · Fraxler" },
      { name: "description", content: "Proyectos de desarrollo web, seguridad electrónica, software y marketing realizados por Fraxler en Puerto Montt." },
      { property: "og:title", content: "Proyectos reales. Soluciones reales. · Fraxler" },
      { property: "og:description", content: "Conoce los proyectos de tecnología y marketing de Fraxler." },
    ],
  }),
  component: () => (
    <>
      <PageHero background="dots" eyebrow="Proyectos" title={<>Proyectos reales.<br /><span className="text-primary">Soluciones reales.</span></>}
        text="Cada proyecto muestra el problema, la solución, las tecnologías utilizadas y el resultado. Estamos documentando nuestros trabajos para publicarlos aquí." />
      <section className="py-16 md:py-24"><div className="container-x"><ProjectsGrid detailed /></div></section>
      <FinalCta />
    </>
  ),
});
