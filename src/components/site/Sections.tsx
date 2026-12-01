import { legacyServiceLink } from "@/lib/services";
import { TechBackground } from "@/components/site/TechBackground";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CONTACT, SOLUTIONS, PROCESS, FLOW, SECTORS, type Solution } from "@/lib/site";

export function SectionHead({ eyebrow, title, text, className = "" }: { eyebrow?: string; title: React.ReactNode; text?: string; className?: string }) {
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 className="mt-3 text-3xl font-bold leading-tight md:text-5xl">{title}</h2>
      {text && <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{text}</p>}
    </div>
  );
}

export function SolutionsGrid({ detailed = false, solutions = SOLUTIONS }: { detailed?: boolean; solutions?: Solution[] }) {
  return (
    <div className={`grid gap-px overflow-hidden rounded-xl border bg-border sm:grid-cols-2 ${solutions.length > 2 ? "xl:grid-cols-4" : ""}`}>
      {solutions.map((s) => (
        <article id={detailed ? s.slug : undefined} key={s.slug} className={`group flex min-w-0 scroll-mt-28 flex-col bg-card p-6 transition-colors hover:bg-surface ${s.emphasis === "ai" ? "border-t-2 border-primary bg-primary/5" : s.emphasis === "featured" ? "border-t-2 border-primary/40" : "border-t-2 border-transparent"}`}>
          <s.icon className="size-6 text-primary" strokeWidth={1.75} aria-hidden />
          <h3 className="mt-6 text-lg font-semibold leading-snug">{s.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          {!detailed && s.concepts && <p className="mt-4 text-xs leading-relaxed text-primary">{s.concepts.join(" · ")}</p>}
          {detailed ? (
            <>
            <ul className="mt-5 space-y-1.5 text-sm">
              {s.items.map((i) => <li key={i} className="flex gap-2"><span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />{i}</li>)}
            </ul>
            {s.note && <p className="mt-5 border-t pt-4 text-sm leading-relaxed text-muted-foreground">{s.note}</p>}
            </>
          ) : (
            <Link {...legacyServiceLink(s.slug)} className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-medium text-primary">
              Conocer solución <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}

export function ProcessSection() {
  return (
    <section className="tech-section bg-surface py-20 md:py-28">
      <TechBackground variant="circuits" />
      <div className="container-x">
        <SectionHead eyebrow="Proceso" title="De un problema a una solución real." />
        <ol className="mt-14 grid gap-10 md:grid-cols-5 md:gap-6">
          {PROCESS.map(([t, d], i) => (
            <li key={t} className="border-t-2 border-foreground/10 pt-6 first:border-primary">
              <span className="font-display text-sm font-semibold text-primary">0{i + 1}</span>
              <h3 className="mt-2 text-xl font-semibold">{t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function FlowSection() {
  return (
    <section className="tech-section py-20 md:py-28">
      <TechBackground variant="waves" />
      <div className="container-x grid gap-14 lg:grid-cols-2 lg:items-center">
        <div>
          <SectionHead eyebrow="Tecnología + Marketing" title={<>Conectamos tecnología, <span className="text-primary">marketing</span> y ventas.</>}
            text="No solo ayudamos a una empresa a generar visibilidad. Podemos conectar marketing, tecnología, automatización y datos para construir procesos comerciales más completos." />
        </div>
        <ol className="relative grid gap-2 sm:grid-cols-2">
          {FLOW.map((f, i) => (
            <li key={f} className="flex items-center gap-4 rounded-lg border bg-card px-5 py-4">
              <span className="font-display text-sm font-semibold text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-medium">{f}</span>
              {i < FLOW.length - 1 && <ArrowRight className="ml-auto size-4 text-primary sm:hidden" aria-hidden />}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function SectorsSection() {
  return (
    <section className="tech-section py-20 md:py-28">
      <TechBackground variant="circuits" />
      <div className="container-x">
        <SectionHead eyebrow="Sectores" title="Soluciones para distintos tipos de empresa."
          text="Nuestras soluciones pueden aplicarse a empresas de distintos rubros y tamaños." />
        <ul className="mt-12 flex flex-wrap gap-3">
          {SECTORS.map((s) => <li key={s} className="rounded-full border px-5 py-2.5 text-sm font-medium">{s}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="tech-section bg-navy text-navy-foreground">
      <TechBackground variant="dots" />
      <div className="container-x py-20 md:py-28">
        <div className="max-w-3xl">
          <h2 className="text-3xl font-bold leading-tight md:text-5xl">¿Tienes un desafío en tu empresa?</h2>
          <p className="mt-5 text-lg leading-relaxed text-navy-muted">
            Cuéntanos qué quieres mejorar y conversemos sobre cómo la tecnología y las herramientas digitales pueden ayudarte.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg" className="h-12 px-6"><Link to="/contacto">Cuéntanos tu proyecto</Link></Button>
            <Button asChild size="lg" variant="outlineDark" className="h-12 px-6">
              <a href={CONTACT.whatsapp} target="_blank" rel="noreferrer"><MessageCircle className="size-4" /> Hablar por WhatsApp</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, title, text, background = "circuits" }: { eyebrow: string; title: React.ReactNode; text?: string; background?: "circuits" | "dots" | "waves" }) {
  return (
    <section className="tech-section border-b">
      <TechBackground variant={background} />
      <div className="container-x fade-up py-16 md:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl text-4xl font-bold leading-[1.08] md:text-6xl">{title}</h1>
        {text && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">{text}</p>}
      </div>
    </section>
  );
}
