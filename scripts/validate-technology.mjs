import assert from "node:assert/strict";
import { JSDOM } from "jsdom";

const origin = "http://127.0.0.1:5173";
const growthSlugs = [
  "estrategia-growth",
  "marketing-digital",
  "contenido-produccion",
  "publicidad-digital",
  "generacion-leads",
  "automatizacion-comercial",
  "analitica",
];
const slugs = [
  "software-digitalizacion",
  "ia-automatizacion",
  "data-business-intelligence",
  "cloud-infraestructura",
  "ciberseguridad",
  "seguridad-control-acceso",
  "managed-it",
  "consultoria-tecnologica",
  ...growthSlugs,
];
const paths = [
  "/",
  "/servicios",
  "/soluciones",
  "/industrias",
  "/proyectos",
  "/nosotros",
  "/contacto",
  ...slugs.map((slug) => `/servicios/${slug}`),
];
const documents = new Map();

for (const path of paths) {
  const response = await fetch(origin + path);
  assert.equal(response.status, 200, path);
  const document = new JSDOM(await response.text()).window.document;
  documents.set(path, document);
  assert.equal(document.querySelectorAll("h1").length, 1, `${path}: one h1`);
}

let linkCount = 0;
for (const [path, document] of documents) {
  for (const link of document.querySelectorAll("a[href]")) {
    const url = new URL(link.getAttribute("href"), origin + path);
    if (url.origin !== origin) continue;
    const destination = documents.get(url.pathname);
    assert.ok(destination, `Unknown destination: ${url.href}`);
    if (url.hash)
      assert.ok(
        destination.getElementById(decodeURIComponent(url.hash.slice(1))),
        `Missing anchor: ${url.href}`,
      );
    linkCount++;
  }
}

const titles = new Set();
const growthCtas = {
  "estrategia-growth": "Conversemos sobre tus objetivos",
  "marketing-digital": "Revisemos tu estrategia digital",
  "contenido-produccion": "Hablemos de tu próximo contenido",
  "publicidad-digital": "Conversemos sobre tu próxima campaña",
  "generacion-leads": "Revisemos cómo llegan tus oportunidades",
  "automatizacion-comercial": "Conversemos sobre tu proceso comercial",
  analitica: "Hablemos de tus indicadores",
};
for (const slug of slugs) {
  const path = `/servicios/${slug}`;
  const document = documents.get(path);
  titles.add(document.title);
  assert.equal(
    document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
    `https://fraxler.cl${path}`,
  );
  for (const selector of [
    'meta[name="description"]',
    'meta[property="og:title"]',
    'meta[property="og:description"]',
    'meta[property="og:url"]',
  ]) {
    assert.ok(document.querySelector(selector)?.getAttribute("content"), `${path}: ${selector}`);
  }
  assert.ok(
    document.body.textContent.includes("no proyectos realizados"),
    `${path}: use case labels`,
  );
  assert.ok(document.querySelector('main a[href="/industrias"]'), `${path}: industry link`);
}
assert.equal(titles.size, 15, "Unique page titles");
assert.equal(
  documents.get("/soluciones").querySelectorAll('main a[href^="/servicios/"]').length,
  15,
);
assert.equal(documents.get("/").querySelectorAll('main a[href^="/servicios/"]').length, 10);

for (const slug of growthSlugs) {
  const document = documents.get(`/servicios/${slug}`);
  const contactLinks = [...document.querySelectorAll('main a[href="/contacto"]')];
  assert.equal(contactLinks.length, 2, `${slug}: hero and final contact CTA`);
  for (const link of contactLinks) assert.equal(link.textContent.trim(), growthCtas[slug], `${slug}: specific CTA`);
  assert.ok(document.querySelector("main .eyebrow")?.textContent.includes("FRAXLER GROWTH"), slug);
  assert.equal(
    document.querySelectorAll('[aria-labelledby="service-audience-heading"] li').length,
    4,
    slug,
  );
  assert.ok(
    document.querySelector('main a[href="/soluciones#technology"]'),
    `${slug}: Technology bridge`,
  );
  assert.ok(document.body.textContent.includes("Growth adaptable a distintos sectores."));
}
const ads = documents.get("/servicios/publicidad-digital").body.textContent;
assert.ok(ads.includes("Honorarios Fraxler"));
assert.ok(ads.includes("independiente de los honorarios de Fraxler"));
assert.ok(
  documents
    .get("/servicios/generacion-leads")
    .body.textContent.includes("Un lead no es necesariamente una venta."),
);
assert.ok(
  documents
    .get("/servicios/automatizacion-comercial")
    .body.textContent.includes("cuando las plataformas y condiciones técnicas lo permiten"),
);
assert.ok(
  documents
    .get("/servicios/contenido-produccion")
    .body.textContent.includes("FRAXLER STUDIO, una capacidad integrada en Growth."),
);
assert.ok(documents.get("/servicios/analitica").body.textContent.includes("Growth Analytics"));

const managed = documents.get("/servicios/managed-it").body.textContent;
for (const text of [
  "Servicios puntuales",
  "Acompañamiento continuo",
  "Formateo cuando corresponda",
  "Configuración de impresoras",
  "Los alcances y modalidades",
])
  assert.ok(managed.includes(text), text);
assert.ok(
  documents.get("/servicios/cloud-infraestructura").body.textContent.includes("Workplace Setup"),
);
assert.ok(
  documents.get("/servicios/ia-automatizacion").body.textContent.includes("No todo necesita IA."),
);

for (const path of ["/ruta-inexistente", "/servicios/no-existe", "/industrias/no-existe"]) {
  assert.equal((await fetch(origin + path)).status, 404, path);
}
const sitemapResponse = await fetch(origin + "/sitemap.xml");
assert.equal(sitemapResponse.status, 200);
const sitemap = await sitemapResponse.text();
for (const path of paths)
  assert.ok(sitemap.includes(`https://fraxler.cl${path}</loc>`), `Sitemap: ${path}`);
console.log(
  `PASS: ${paths.length} routes, ${linkCount} internal links/anchors, catalog/Home links, SEO, specific content, sitemap and 404s.`,
);
