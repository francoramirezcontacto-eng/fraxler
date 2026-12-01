import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero, FinalCta } from "@/components/site/Sections";
import { ServiceCatalog } from "@/components/site/ServiceCatalog";
import { pageSeo } from "@/lib/seo";

export const Route = createFileRoute("/soluciones")({
  head: () =>
    pageSeo(
      "/soluciones",
      "Soluciones de tecnología y Growth | FRAXLER",
      "Explora las capacidades de FRAXLER en tecnología, digitalización y crecimiento para empresas y PYMES de Puerto Montt y Los Lagos.",
    ),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Soluciones"
        title={
          <>
            Tecnología para operar.
            <br />
            <span className="text-primary">Estrategia para crecer.</span>
          </>
        }
        text="Combinamos tecnología, estrategia y ejecución para ayudar a las empresas a mejorar su operación, digitalizar procesos y generar nuevas oportunidades de crecimiento."
      />
      <nav aria-label="Categorías de soluciones" className="container-x flex flex-wrap gap-3 py-6">
        <Link
          to="/soluciones"
          hash="technology"
          className="rounded-full border px-5 py-3 text-sm hover:border-primary hover:text-primary"
        >
          Explorar Technology ↓
        </Link>
        <Link
          to="/soluciones"
          hash="growth"
          className="rounded-full border px-5 py-3 text-sm hover:border-primary hover:text-primary"
        >
          Explorar Growth ↓
        </Link>
      </nav>
      <ServiceCatalog />
      <FinalCta />
    </>
  );
}
