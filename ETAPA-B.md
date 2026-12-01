# Etapa B — Páginas individuales FRAXLER TECHNOLOGY

## Estado y alcance

Se revisaron los archivos actuales antes de continuar. La Etapa A conserva header, mega menús, acordeones móviles, catálogo, industrias, SEO y sitemap. Se aprovechó la implementación inicial de Technology, incorporando las precisiones del último documento del usuario.

Git no está disponible en PATH ni en la ubicación habitual comprobada; no fue posible obtener un estado de cambios o comparación de commits. La revisión se realizó directamente sobre los archivos del proyecto. No se modificó el historial.

## Rutas y contenido

| Ruta | Contenido específico |
| --- | --- |
| `/servicios/software-digitalizacion` | Digitalización, formularios, sistemas y portales. Excel se presenta como herramienta útil cuyo alcance se evalúa según el proceso. Ejemplos de solicitudes, inventario y órdenes de trabajo. |
| `/servicios/ia-automatizacion` | “No todo necesita IA”, diagnóstico de oportunidades, cuatro flujos conectados, validación humana y proceso de seis pasos. |
| `/servicios/data-business-intelligence` | Fuentes dispersas, calidad de datos, indicadores, Power BI, SQL, reportes y aplicaciones comerciales y operacionales. |
| `/servicios/cloud-infraestructura` | Redes, cloud, Microsoft 365 y Workplace Setup: recomendación de equipos, preparación, software, periféricos y migración de información. |
| `/servicios/ciberseguridad` | Controles esenciales: MFA, permisos, accesos, endpoints, respaldos y orientación a usuarios. |
| `/servicios/seguridad-control-acceso` | CCTV, NVR/DVR, sensores y accesos; nota de requisitos y autorizaciones para instalaciones reguladas. |
| `/servicios/managed-it` | Servicios puntuales y acompañamiento continuo. Incluye soporte técnico, formateo cuando corresponda, programas, impresoras, mantenimiento y migración. Alcances acordados por empresa. |
| `/servicios/consultoria-tecnologica` | Diagnóstico, evaluación, prioridades, roadmap, planificación e identificación de oportunidades de automatización antes de invertir. |

Los ejemplos se identifican expresamente como aplicaciones posibles, no proyectos realizados. El CCTV permanece como `proximamente` en los datos existentes: no se agregó enlace a un caso publicado ni imágenes. No se incorporaron garantías de disponibilidad, SLA, certificaciones o capacidades avanzadas no declaradas.

## Arquitectura de datos y componentes

- `services.ts` mantiene el catálogo compartido. Technology incorpora datos de `technology-details.ts`, tipados con `ServiceDetail`.
- Cada servicio contiene headline, descripción, problema, síntomas, capacidades, aplicaciones, proceso, soluciones relacionadas, CTA y SEO propios.
- Campos opcionales permiten variaciones: notas destacadas, modalidades, bloque Workplace Setup, ejemplos en cuadrícula y flujos.
- Una sola ruta dinámica `servicios_.$slug.tsx` resuelve las ocho URL. El sufijo de TanStack evita anidar estas páginas en el contenido de `/servicios`, que sigue funcionando. Solo se publican servicios con detalle; Growth y slugs desconocidos devuelven 404.
- El loader devuelve únicamente el slug serializable; los iconos permanecen en el catálogo.
- `serviceLink` centraliza los destinos: Technology a páginas propias, Growth a anclas del catálogo. `legacyServiceLink` conserva compatibilidad con los slugs de la Home.
- `ServicePage` compone `ServiceHero`, `ServiceProblem`, `ServiceCapabilities`, `ServiceUseCases`, `ServiceProcess`, `RelatedServices` y `ServiceCTA`.
- Se reutilizan SectionHead, TechBackground y Button. El hero neural de la Home no se modifica.
- Cada página tiene un H1, title, description, canonical y Open Graph. Las ocho URL se añaden al sitemap sin retirar rutas anteriores.

## Archivos creados en la Etapa B

- `src/lib/technology-details.ts`
- `src/components/site/ServicePage.tsx`
- `src/routes/servicios_.$slug.tsx`
- `scripts/validate-technology.mjs`
- `ETAPA-B.md`

## Archivos modificados en la Etapa B

- `src/lib/services.ts`
- `src/components/site/Header.tsx` — destinos Technology, sin rediseño.
- `src/components/site/ServiceCatalog.tsx` — CTA Technology a las nuevas páginas; Growth conserva su despliegue.
- `src/components/site/Sections.tsx` — enlaces Technology de Home.
- `src/components/site/Footer.tsx` — actualización de enlaces existentes.
- `src/routes/sitemap[.]xml.ts`
- `src/routeTree.gen.ts` — generado por TanStack.
- `src/components/site/Header.test.tsx`
- `src/lib/architecture.test.ts`

## Validación final

- `npx tsc --noEmit`: correcto.
- `npm run build`: correcto, cliente y servidor. Mantiene los avisos existentes de Vite/Nitro sobre tsconfig paths e inlineDynamicImports.
- `npm test`: 12 pruebas correctas en 3 archivos.
- `node scripts/validate-technology.mjs`: correcto, con el servidor local activo.
- 15 páginas responden 200; un H1 por página.
- 359 enlaces internos y anclas comprobados sobre el HTML servido.
- 8 destinos Technology verificados en Home y catálogo.
- Mega menú y móvil: pruebas DOM comprueban ocho enlaces Technology y siete enlaces Growth al catálogo; apertura/cierre, hover, flecha abajo, Escape y foco.
- Metadatos únicos y canonical por cada nueva ruta, Open Graph, etiquetas de ejemplos y enlaces a Industrias comprobados.
- Sitemap incluye las 15 páginas.
- Rutas inexistentes y `/servicios/marketing-digital` devuelven 404: Growth no se publicó.
- Responsive revisado en código: grids adaptativos, flujos verticales en móvil, textos de CTA con salto de línea y elementos flexibles con `min-w-0`.

La herramienta de navegador no tiene sesiones disponibles. Quedan pendientes revisión visual en desktop/tablet/móvil, medición real de overflow, consola cliente y navegación manual de extremo a extremo. Las pruebas DOM y HTTP no sustituyen esa revisión.

No se cambiaron formulario, backend, infraestructura, tipografías, paleta ni diseño de la Home. No se crearon páginas Growth ni páginas individuales de industrias.

Detenerse al terminar esta etapa. La Etapa C requiere una nueva aprobación del usuario.
