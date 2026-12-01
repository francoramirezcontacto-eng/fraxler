# Etapa C — FRAXLER GROWTH

## Alcance

Se incorporaron siete páginas comerciales al sistema existente, conservando el diseño navy, los componentes, el formulario y la infraestructura. No se simplificó la Home; solo se actualizaron sus destinos Growth. No se modificó el contenido de Technology ni se crearon páginas de industrias.

## Rutas nuevas

| Ruta | Contenido principal |
| --- | --- |
| `/servicios/estrategia-growth` | Diagnóstico comercial, propuesta, canales y roadmap. El recorrido estrategia → visibilidad → captación → conversión → seguimiento → medición → optimización se explica sin métricas inventadas. |
| `/servicios/marketing-digital` | Presencia y acciones conectadas con objetivos de negocio; integra canales, contenido, campañas y proceso comercial. |
| `/servicios/contenido-produccion` | Contenido audiovisual y digital. FRAXLER STUDIO permanece integrado en Growth. Incluye modalidades de producción y proceso de seis pasos. |
| `/servicios/publicidad-digital` | Meta Ads, objetivos, creatividades y optimización. Distingue honorarios Fraxler de presupuesto del cliente destinado a plataformas. |
| `/servicios/generacion-leads` | Captura, registro y seguimiento de oportunidades. Un lead no se presenta como venta; incluye un flujo posible de captación. |
| `/servicios/automatizacion-comercial` | CRM, asignación, avisos y seguimiento; dos flujos de ejemplo e integraciones condicionadas a viabilidad técnica. |
| `/servicios/analitica` | Marketing, tráfico, fuentes, leads y conversiones; compara el alcance de Growth Analytics con Data & BI. |

Cada página tiene cuatro situaciones en “Para quién es”, aplicaciones identificadas como ejemplos, un proceso propio y entre dos y tres soluciones relacionadas. Los CTA exactos solicitados aparecen en hero y cierre, enlazados a `/contacto`.

No se incluyeron Google Ads como capacidad confirmada, casos ficticios, imágenes generadas, cifras de resultados, precios, promesas de leads/ventas ni garantías publicitarias.

## Arquitectura y componentes

- `growth-details.ts` contiene el contenido específico de los siete servicios y utiliza el tipo `ServiceDetail` existente.
- `services.ts` agrega esos detalles al catálogo Growth. El helper existente `serviceLink` activa automáticamente los destinos del mega menú, móvil y `/soluciones`.
- Se reutiliza la ruta dinámica `servicios_.$slug.tsx`; no se duplican siete archivos de JSX. Solo cambia el nombre interno del componente de ruta para representar ambas categorías.
- Se reutilizan `ServicePage`, `ServiceHero`, `ServiceProblem`, `ServiceAudience`, `ServiceCapabilities`, `ServiceUseCases`, `ServiceProcess`, `RelatedServices` y `ServiceCTA`, junto con `SectionHead`, `TechBackground` y `Button`.
- El componente nuevo `GrowthTechnologyBridge` ofrece un bloque discreto de conexión a `/soluciones#technology`, exclusivo de Growth.
- Las variaciones de composición utilizan campos existentes: cuadrículas para Marketing, Contenido y Analítica; comparaciones para Publicidad y Analítica; flujos para Leads y Automatización; bloque estratégico para Estrategia.
- Technology conserva sus textos y composición. Las condiciones de categoría permiten a Growth utilizar eyebrow y títulos pertinentes sin alterar la salida de Technology.
- Los flujos de siete pasos permanecen verticales hasta pantallas de 1280 px; los flujos existentes más cortos conservan su comportamiento.

## Archivos creados

- `src/lib/growth-details.ts`
- `src/components/site/GrowthTechnologyBridge.tsx`
- `ETAPA-C.md`

## Archivos modificados

- `src/lib/services.ts`: detalles, metadata y destinos legacy Growth.
- `src/components/site/ServicePage.tsx`: categoría Growth, conexión a Technology y adaptación del flujo largo.
- `src/components/site/BusinessPillars.tsx`: destino del enlace general Growth de Home.
- `src/routes/servicios_.$slug.tsx`: nombre interno de componente genérico.
- `src/routes/sitemap[.]xml.ts`: inclusión de las siete páginas Growth.
- `src/lib/architecture.test.ts`: publicación y relaciones Growth.
- `src/components/site/Header.test.tsx`: destinos y navegación Growth.
- `scripts/validate-technology.mjs`: el verificador existente ahora comprueba ambas categorías y sus rutas.

Header y ServiceCatalog no requieren cambios de JSX: consumen los datos y helpers existentes. Los enlaces de las dos tarjetas Growth actuales de Home se actualizan mediante `legacyServiceLink`, conservando su contenido y diseño.

## SEO

Las siete páginas tienen title y meta description específicos, canonical `https://fraxler.cl/servicios/<slug>`, Open Graph y un H1 por página. Se reutiliza `pageSeo`. El sitemap conserva las rutas existentes y ahora incluye 22 páginas.

## Validación final

- `npx tsc --noEmit`: correcto.
- `npm run build`: correcto, cliente y servidor. Persisten los avisos existentes de Vite/Nitro sobre tsconfig paths e inlineDynamicImports.
- `npm test`: 15 pruebas correctas en 3 archivos.
- `node scripts/validate-technology.mjs`: correcto.
- 22 rutas públicas responden 200; 512 enlaces internos y anclas comprobados.
- 15 títulos de servicios únicos, canonical, meta description y Open Graph comprobados.
- `/soluciones` enlaza a las 15 páginas de servicio; Home mantiene sus diez tarjetas de servicios y enlaces válidos.
- Mega menú y móvil enlazan a las siete nuevas páginas Growth. Pruebas DOM cubren hover, apertura, foco, flecha abajo, Escape, cierre y selección de enlaces Growth.
- Se comprueban CTA exactos en hero y cierre, cuatro situaciones por servicio, enlace a Industrias y conexión a Technology.
- Se comprueban las distinciones comerciales de Publicidad, Leads, Studio, Automatización y Analítica.
- Se valida que las soluciones relacionadas existan, estén publicadas y no excedan cuatro.
- Sitemap completo y respuestas 404 para rutas inexistentes, incluido un sector sin página individual.
- Revisión responsive en código: grids adaptativos, CTA con salto de línea, contenedores flexibles y flujos verticales en pantallas pequeñas.

## Limitaciones pendientes

No hay navegador ni aplicaciones disponibles en la herramienta de revisión visual. Quedan pendientes desktop/tablet/móvil en navegador, medición real de overflow, consola cliente y navegación manual completa. Las pruebas DOM y HTTP no sustituyen esa revisión visual.

La vista local está disponible con `npm run dev` en `http://127.0.0.1:5173`. No se publicó ni desplegó el sitio.

La implementación se detiene en la Etapa C. No iniciar otra etapa sin una nueva instrucción del usuario.
