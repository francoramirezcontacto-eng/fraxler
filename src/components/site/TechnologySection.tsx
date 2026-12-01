import { AI_DIAGNOSIS, TECHNOLOGY, TECHNOLOGY_SOLUTIONS } from "@/lib/site";
import { SectionHead, SolutionsGrid } from "@/components/site/Sections";

export function TechnologySection({ detailed = false }: { detailed?: boolean }) {
  return (
    <div id="technology-solutions" className="scroll-mt-24">
      <SectionHead eyebrow="Fraxler Technology" title={TECHNOLOGY.title} text={TECHNOLOGY.description} />
      <div className="mt-10"><SolutionsGrid solutions={TECHNOLOGY_SOLUTIONS} detailed={detailed} /></div>
      {detailed && (
        <aside className="mt-8 rounded-xl border bg-card p-6 sm:p-8" aria-labelledby="ai-diagnosis-title">
          <p className="eyebrow">IA aplicada a procesos reales · {AI_DIAGNOSIS.status}</p>
          <h3 id="ai-diagnosis-title" className="mt-3 text-xl font-semibold">{AI_DIAGNOSIS.title}</h3>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{AI_DIAGNOSIS.description}</p>
        </aside>
      )}
    </div>
  );
}
