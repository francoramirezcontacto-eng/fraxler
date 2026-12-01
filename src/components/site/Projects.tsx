import { useState } from "react";
import { ImageIcon, Expand, ChevronLeft, ChevronRight } from "lucide-react";
import { PROJECTS } from "@/lib/site";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

export function ProjectGallery({ images, title }: { images: { src: string; caption: string }[]; title: string }) {
  const [index, setIndex] = useState(0);
  const shot = images[index];
  if (!shot) return null;
  const { src, caption } = shot;
  const move = (delta: number) => setIndex((current) => (current + delta + images.length) % images.length);
  const keys = (event: React.KeyboardEvent) => {
    if (event.key === "ArrowLeft") { event.preventDefault(); move(-1); }
    if (event.key === "ArrowRight") { event.preventDefault(); move(1); }
  };
  const controls = () => <div className="flex items-center justify-between gap-3 border-t px-3 py-2">
    <button type="button" onClick={() => move(-1)} disabled={images.length < 2} aria-label="Imagen anterior" className="flex size-10 shrink-0 items-center justify-center rounded-full border hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"><ChevronLeft className="size-5" /></button>
    <p role="status" aria-live="polite" className="min-w-0 text-center text-xs text-muted-foreground">{index + 1} / {images.length} · {caption}</p>
    <button type="button" onClick={() => move(1)} disabled={images.length < 2} aria-label="Imagen siguiente" className="flex size-10 shrink-0 items-center justify-center rounded-full border hover:bg-primary/10 focus-visible:outline-2 focus-visible:outline-primary disabled:opacity-40"><ChevronRight className="size-5" /></button>
  </div>;
  return (
    <Dialog>
      <div role="region" aria-label={`Imágenes de ${title}`} aria-roledescription="carrusel" onKeyDown={keys}>
      <DialogTrigger asChild>
        <button type="button" aria-label={`Ver imágenes de ${title}`} className="group relative block w-full cursor-zoom-in overflow-hidden bg-muted focus-visible:outline-offset-[-4px]">
          <img src={src} alt={caption} loading="lazy" decoding="async" className="aspect-[2.2/1] w-full object-contain" />
          <span className="absolute bottom-2 right-2 flex items-center gap-2 rounded-full bg-background/95 px-3 py-2 text-xs text-primary"><Expand className="size-4" aria-hidden />Ver imágenes</span>
        </button>
      </DialogTrigger>
      {controls()}
      </div>
      <DialogContent onKeyDown={keys} className="max-h-[90svh] w-[calc(100%-2rem)] max-w-6xl overflow-y-auto rounded-xl p-4 pt-10 sm:p-6" aria-describedby={undefined}>
        <DialogTitle className="pr-6 text-base leading-snug">{title}</DialogTitle>
        <img src={src} alt={caption} className="max-h-[70svh] w-full object-contain" />
        {controls()}
      </DialogContent>
    </Dialog>
  );
}

export function ProjectsGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <div className="grid items-start gap-6 md:grid-cols-2">
      {PROJECTS.map((p) => (
        <article key={p.title} className="flex min-w-0 flex-col overflow-hidden rounded-xl border bg-card">
          {p.image ? (
            <ProjectGallery images={[{ src: p.image, caption: p.title }, ...(p.gallery ?? [])]} title={p.title} />
          ) : (
            <div className="flex aspect-[16/9] flex-col items-center justify-center gap-3 bg-muted text-muted-foreground">
              <ImageIcon className="size-8" strokeWidth={1.25} aria-hidden />
              <span className="text-sm">{p.status !== "proximamente" ? "Capturas del proyecto por incorporar" : "Fotografía del proyecto próximamente"}</span>
            </div>
          )}
          <div className="flex flex-1 flex-col p-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="eyebrow">{p.category}</span>
              {p.status === "proximamente" && <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">Próximamente</span>}
              {p.status === "demo" && <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">Demo desarrollada por Fraxler</span>}
              {p.status === "concepto" && <span className="rounded-full border px-3 py-1 text-xs text-muted-foreground">Diseño de plataforma</span>}
            </div>
            <h3 className="mt-3 text-xl font-semibold leading-snug">{p.title}</h3>
            {p.summary && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.summary}</p>}
            {detailed && (p.problem || p.solution || p.tech?.length || p.result) && (
              <dl className="mt-6 grid gap-4 border-t pt-6 text-sm sm:grid-cols-2">
                {[["Problema", p.problem], ["Solución", p.solution], ["Tecnologías", p.tech?.join(", ")], ["Resultado", p.result]].filter(([, v]) => Boolean(v)).map(([k, v]) => (
                  <div key={k}>
                    <dt className="font-semibold">{k}</dt>
                    <dd className="mt-1 text-muted-foreground">{v ?? "Por publicar"}</dd>
                  </div>
                ))}
              </dl>
            )}
            {detailed && p.features && (
              <div className="mt-6 border-t pt-6">
                <h4 className="text-sm font-semibold">{p.status === "concepto" ? "Áreas de la propuesta" : "Funcionalidades del proyecto"}</h4>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                  {p.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
