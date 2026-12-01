import { createFileRoute } from "@tanstack/react-router";
import about from "@/assets/about.png";
import { PageHero, SectorsSection, FinalCta } from "@/components/site/Sections";

export const Route = createFileRoute("/nosotros")({
  head: () => ({
    meta: [
      { title: "Nosotros · Tecnología con propósito | Fraxler" },
      { name: "description", content: "Fraxler es una empresa joven de tecnología y marketing en Puerto Montt que combina tecnología, estrategia y ejecución." },
      { property: "og:title", content: "Nosotros · Fraxler" },
      { property: "og:description", content: "Tecnología con propósito: soluciones adaptadas a la realidad de cada negocio." },
    ],
  }),
  component: () => (
    <>
      <PageHero background="waves" eyebrow="Nosotros" title={<>Tecnología con <span className="text-primary">propósito.</span></>} />
      <section className="py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-20">
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p className="text-2xl font-medium leading-snug text-foreground">
              Fraxler nace con la idea de acercar soluciones tecnológicas y digitales a empresas que buscan mejorar su operación y crecer.
            </p>
            <p>Nuestro enfoque combina tecnología, estrategia y ejecución para crear soluciones adaptadas a la realidad de cada negocio.</p>
            <p>Queremos ser un socio tecnológico y estratégico: alguien que entiende cómo funciona tu empresa y te acompaña tanto en tu operación interna como en tu crecimiento comercial.</p>
          </div>
          <img src={about} alt="Conversación con el dueño de un comercio local" width={1280} height={960} loading="lazy" className="aspect-[4/3] w-full rounded-xl object-cover" />
        </div>
      </section>
      <section className="bg-surface py-16 md:py-24">
        <div className="container-x grid gap-px overflow-hidden rounded-xl border bg-border md:grid-cols-3">
          {[["Cercanía", "Conversamos directo, sin tecnicismos innecesarios."], ["Criterio", "Recomendamos solo lo que tiene sentido para tu negocio."], ["Ejecución", "Implementamos y acompañamos hasta ver resultados."]].map(([t, d]) => (
            <div key={t} className="bg-card p-8">
              <h2 className="text-xl font-semibold">{t}</h2>
              <p className="mt-2 text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <SectorsSection />
      <FinalCta />
    </>
  ),
});
