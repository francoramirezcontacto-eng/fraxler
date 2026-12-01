# Etapa A — Arquitectura de navegación

## Implementado

- Header con Inicio, Servicios, Industrias, Proyectos, Nosotros, Contacto y CTA.
- Servicios en dos columnas en desktop; acordeones anidados en móvil.
- Menú de industrias agrupado por actividad.
- Catálogo `/soluciones` con 8 servicios Technology y 7 Growth.
- Página `/industrias` con 18 sectores en cuatro grupos y cinco sectores prioritarios destacados sutilmente.
- Datos tipados para ampliar servicios e industrias, metadatos y sitemap.
- Conservación de `/servicios` y sus anclas actuales para no romper enlaces existentes.

En esta etapa los enlaces de servicio llevan a anclas de `/soluciones`. “Conocer solución” despliega capacidades y un enlace a contacto. Las páginas individuales se implementarán en B y C; no se publicaron rutas vacías. La Home y su simplificación corresponden a D.

## Archivos creados

- `src/lib/services.ts`: catálogo y estructura de futuros detalles de servicio.
- `src/lib/industries.ts`: sectores, grupos y soluciones relacionadas.
- `src/lib/seo.ts`: metadatos reutilizables.
- `src/components/site/ServiceCatalog.tsx`: componentes ServiceCatalog y ServiceCard.
- `src/routes/soluciones.tsx`: página general de capacidades.
- `src/routes/industrias.tsx`: página general de industrias.
- `src/lib/architecture.test.ts`: integridad del catálogo y relaciones.
- `src/components/site/Header.test.tsx`: interacción del menú.
- `ETAPA-A.md`: este registro.

## Archivos modificados

- `src/components/site/Header.tsx`: navegación desktop y móvil.
- `src/routes/sitemap[.]xml.ts`: inclusión de las dos páginas nuevas.
- `src/routeTree.gen.ts`: actualizado automáticamente por TanStack.

## Validación

- TypeScript: correcto.
- Build cliente y servidor: correcto; conserva los avisos existentes de Vite/Nitro.
- Vitest: 7 pruebas correctas en 3 archivos.
- HTTP: Inicio, Servicios, Soluciones, Industrias, Proyectos, Nosotros y Contacto responden 200.
- 194 enlaces internos y anclas comprobados sobre el HTML servido.
- Ruta inexistente responde 404.
- Sitemap incluye las siete páginas.
- Canonical y Open Graph presentes en las dos páginas nuevas.
- Pruebas DOM: apertura, cierre con Escape, recuperación del foco, cierre externo, salida de foco, enlaces de industrias y acordeones móviles.

Pendiente: revisión visual de desktop/tablet/móvil, overflow y consola del navegador. La herramienta de navegador no tiene ninguna sesión disponible y no pudo abrir el navegador integrado. Las pruebas DOM no sustituyen esa revisión visual.

Detenerse aquí: no avanzar a B, C ni D sin la aprobación del usuario.

## Refinamientos de mega menús

- Servicios mantiene sus dos columnas y ancho de 760 px. Filas completas con altura mínima de 40 px, iconos centrados y hover/focus azul muy sutil.
- Industrias muestra los 17 sectores solicitados, sin descripciones, en cuatro columnas desktop. Todos enlazan a sus anclas existentes.
- La selección de navegación está separada del catálogo completo: no elimina PYMES ni cambia las agrupaciones de la página general.
- Móvil conserva Servicios → categoría → servicio y ahora incluye Industrias → agrupación → industria. Los acordeones usan grupos exclusivos, altura limitada y scroll interno; el botón de cierre queda fuera del área desplazable.
- No se añadió overlay: no hay navegador disponible para comprobar si mejora visualmente el resultado.
- Modificados: `Header.tsx`, `Header.test.tsx`, `industries.ts` y este registro.
- TypeScript y build correctos. Diez pruebas correctas, incluyendo hover, foco, flecha abajo, Escape, cierre y enlaces de industrias. Siete rutas y 194 enlaces/anclas del HTML servido comprobados; las anclas del dropdown se comprueban además en las pruebas DOM.
- Pendiente: validación visual desktop/tablet/móvil, overflow real y consola del navegador. El entorno sigue sin sesiones de navegador disponibles.
- Etapa B no iniciada.
