import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/lib/services";

const PAGES = ["/", "/soluciones", "/industrias", "/servicios", "/proyectos", "/nosotros", "/contacto", ...services.filter((service) => service.detail).map((service) => `/servicios/${service.slug}`)];

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const base = "https://fraxler.cl";
        const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.map((p) => `  <url><loc>${base}${p}</loc></url>`).join("\n")}
</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml" } });
      },
    },
  },
});
