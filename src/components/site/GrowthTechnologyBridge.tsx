import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export function GrowthTechnologyBridge() {
  return (
    <aside className="container-x pt-14 md:pt-20" aria-labelledby="growth-technology-heading">
      <div className="grid gap-6 border-y py-8 md:grid-cols-[1fr_1.5fr] md:gap-12">
        <h2 id="growth-technology-heading" className="text-2xl font-semibold">
          Growth conectado con <span className="text-primary">Technology.</span>
        </h2>
        <div>
          <p className="leading-relaxed text-muted-foreground">
            Cuando el proceso lo requiere, podemos conectar marketing con software, automatización,
            datos y herramientas comerciales.
          </p>
          <Link
            to="/soluciones"
            hash="technology"
            className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-primary"
          >
            Conocer Technology <ArrowRight className="size-4 shrink-0" aria-hidden />
          </Link>
        </div>
      </div>
    </aside>
  );
}
