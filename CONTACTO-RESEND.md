# Formulario de contacto · Resend

## Estado

Implementado: formulario → POST `/api/contact` → validación/antispam → API HTTPS de Resend → destinatario configurado. No se ha publicado la web, modificado DNS ni enviado correo real. Es necesario configurar la cuenta y las variables antes de probar recepción en Gmail.

Se mantienen diseño, correo visible y WhatsApp. El `mailto:` del formulario fue eliminado; el enlace de correo del bloque de información se conserva deliberadamente. No hay base de datos, archivos de consultas, CRM, newsletter ni nueva dependencia.

## Arquitectura comprobada

- TanStack Start: ruta de servidor en `src/routes/api.contact.ts`, igual al patrón existente del sitemap. `ANY` deriva al handler que solo acepta POST y devuelve 405 con `Allow: POST` para otros métodos.
- Nitro se usa al compilar con preset `cloudflare-module`; el destino es Cloudflare Workers, no un hosting estático ni Pages Functions.
- La versión instalada de Nitro pasa bindings en `request.runtime.cloudflare.env`. El handler usa esos valores por petición. En Vite local utiliza `process.env`, cargado expresamente desde `.env.local` por la configuración de desarrollo.
- `fetch` nativo hacia `https://api.resend.com/emails`, únicamente en servidor. No se necesita el SDK ni se añaden dependencias. [API de Resend](https://resend.com/docs/api-reference/emails/send-email).
- `src/router.tsx` captura solo el pathname anterior al navegar a Contacto. Se consume mediante sessionStorage; sin almacenamiento disponible se usa el referrer del mismo origen o `/contacto`. No se guardan mensajes ni datos personales. El origen enviado no tiene autoridad de seguridad y se normaliza contra SITE_URL; se descartan URLs externas y query strings.

## Variables necesarias

| Variable | Configuración |
| --- | --- |
| `RESEND_API_KEY` | Clave real creada en tu cuenta Resend; secreto exclusivamente de servidor |
| `CONTACT_TO_EMAIL` | `francoramirez.contacto@gmail.com` |
| `CONTACT_FROM_EMAIL` | `web@fraxler.cl` después de verificar el dominio |
| `CONTACT_FROM_NAME` | `Fraxler Web` |
| `SITE_URL` | `https://fraxler.cl` |

No utilizar prefijo `VITE_`. `.env.example` contiene solo un placeholder, no una clave válida. `.env`, `.env.*` y `.dev.vars` están ignorados, con excepción de `.env.example`. No pegar claves en el chat, código, archivos versionados ni capturas.

## Configurar Resend y DNS

1. Crear o abrir tu cuenta Resend. La integración puede comenzar con el plan gratuito, dentro de sus cuotas: la documentación consultada indica 100 correos diarios y 3.000 mensuales. Consultar el panel de la cuenta para límites vigentes. [Cuotas de Resend](https://resend.com/docs/knowledge-base/account-quotas-and-limits).
2. En **Domains → Add Domain**, añadir `fraxler.cl` para usar exactamente `web@fraxler.cl`.
3. Abrir las instrucciones de verificación de ese dominio en TU cuenta. Copiar al proveedor DNS los registros de envío que aparezcan allí, con sus nombres, tipos, valores, prioridades y TTL exactos. Resend proporciona los registros para autenticación DKIM y SPF y los que correspondan para el Return-Path; no se incluyen aquí valores DNS inventados. No habilitar recepción de correo ni sustituir los MX del correo existente para este formulario.
4. Volver a Resend y comprobar que el dominio figura verificado. No se necesita crear un buzón `web@fraxler.cl` para usarlo como remitente autenticado. [Dominios verificados](https://resend.com/docs/dashboard/domains/introduction).
5. Crear una API key con permiso de envío, limitada al dominio cuando corresponda, y configurarla de forma privada.
6. Mantener `FROM = Fraxler Web <web@fraxler.cl>`. `reply_to` se rellena con el correo validado del visitante: al responder desde Gmail, se responde al cliente.

### Prueba antes de verificar fraxler.cl

Usar temporalmente `CONTACT_FROM_EMAIL=onboarding@resend.dev` y `CONTACT_TO_EMAIL` igual al correo asociado a tu cuenta Resend. El remitente de prueba solo permite enviar a ese destinatario; si tu cuenta está asociada a otro correo, no podrá probarse aún la recepción en el Gmail solicitado. Después de verificar el dominio, restaurar remitente y destinatario de producción. [Restricción del remitente de prueba](https://resend.com/docs/knowledge-base/403-error-resend-dev-domain).

## Desarrollo local

Desde `web fraxler`, copiar el ejemplo una sola vez, sin sobrescribir un archivo privado existente:

```powershell
Copy-Item .env.example .env.local
```

Editar `.env.local` localmente con la clave real y los valores de prueba o producción. Reiniciar completamente `npm run dev` cada vez que cambien las variables. Abrir `http://127.0.0.1:5173/contacto`, completar nombre, correo y al menos 10 caracteres de mensaje, y enviar. El selector de servicio es opcional. Verificar mensaje de éxito, llegada a Gmail y destinatario de Responder.

Sin configuración, la API devuelve 503 `{ "success": false, "error": "send_error" }`. En desarrollo se escribe un aviso de configuración faltante sin mostrar valores. La interfaz presenta el error genérico y conserva lo escrito.

Pruebas sin correo real:

```powershell
npx tsc --noEmit
npm test
npm run build
node scripts/validate-contact.mjs
```

El último script importa el Worker compilado y simula todas las llamadas externas. No requiere clave, cuenta ni DNS y nunca envía correos reales. No se realizan reintentos automáticos ante un timeout, porque el proveedor podría haber aceptado el mensaje antes de perderse la respuesta.

## Cloudflare en producción (pasos manuales, no ejecutados)

1. En Cloudflare Dashboard → Workers & Pages, seleccionar el Worker real asociado al dominio. El build actual genera `.output/server/wrangler.json`; comprobar su `name` antes del próximo despliegue. No asumir que el nombre generado coincide con un Worker ya publicado.
2. Ir a Settings → Variables and Secrets. Agregar `RESEND_API_KEY` de tipo **Secret**. Agregar las otras cuatro variables como texto con los valores de la tabla. Configurarlas en el entorno correcto. Estos valores deben estar disponibles en ejecución, no solo durante el build.
3. Guardar/aplicar mediante el flujo del panel cuando se autorice publicar la versión. No editar `.output/server/wrangler.json` a mano: es generado y se sobrescribe al compilar. Confirmar las variables después de futuros despliegues.
4. Alternativa para la clave, cuando se autorice actualizar el Worker existente:

```powershell
npx wrangler secret put RESEND_API_KEY --name NOMBRE_REAL_DEL_WORKER
```

El comando solicita la clave interactivamente; no escribirla en la línea de comandos. **`secret put` crea y despliega una versión del Worker**. No se ha ejecutado. Para flujos con versiones, Cloudflare ofrece `wrangler versions secret put`; revisar el flujo utilizado antes de aplicarlo. [Secretos en Cloudflare](https://developers.cloudflare.com/workers/configuration/secrets/).

No publicar el directorio de assets como sitio exclusivamente estático: `/api/contact` necesita el Worker generado por Nitro. No hay secretos en `wrangler.toml` ni en la configuración generada.

## Controles y límites

- Validación server-side: nombre 2–100, correo válido hasta 255, empresa hasta 100, teléfono hasta 30, mensaje 10–2000, sourcePage hasta 300. Strings recortados; servicio limitado a 16 opciones previstas (15 servicios y consulta general).
- Body máximo 16 KiB, comprobado durante la lectura, incluso sin Content-Length. Solo JSON y POST. Orígenes de navegador ajenos se rechazan.
- Honeypot oculto con `hidden`, `aria-hidden`, `tabIndex=-1` y autocomplete desactivado. Una carga válida con el campo lleno recibe éxito genérico, pero no se envía.
- Se rechazan envíos en menos de 1,5 segundos. El timestamp del cliente es manipulable: es una heurística, no una garantía contra bots. Un reloj del dispositivo adelantado puede causar rechazo.
- No se implementa rate limit en memoria. No se crean KV ni Durable Objects. La protección inicial no impide ataques automatizados sofisticados ni garantiza las cuotas.
- Para una fase posterior: evaluar el binding nativo de Rate Limiting de Workers (no exige KV/DO), que requiere configurar un binding y usa contadores por ubicación, no un contador global exacto. Revisar disponibilidad en la cuenta antes de activarlo. Turnstile puede integrarse en el handler antes de llamar a Resend. [Rate Limiting de Cloudflare](https://developers.cloudflare.com/workers/runtime-apis/bindings/rate-limit/).
- Correo profesional en texto plano: nombre, empresa, correo, teléfono, servicio, origen y fecha UTC. No se interpreta HTML del visitante.
- Timeout de proveedor 12 s; cliente 20 s. Errores de proveedor/red no exponen respuestas, claves ni trazas. Respuesta de éxito implica aceptación por Resend, no prueba de entrega a bandeja de entrada.
- La aplicación no almacena consultas ni las imprime. El mensaje se procesa en Resend y llega al buzón de destino, sujeto a sus políticas de retención.
- Botón deshabilitado y bloqueo inmediato de doble envío; éxito limpia el formulario; error conserva campos. Estados anunciados con `role=status`, `aria-live` y labels existentes.

## Archivos

Creados:

- `.env.example`
- `src/lib/contact.ts`: opciones y normalización del origen.
- `src/lib/contact.server.ts`: validación, controles, configuración y envío.
- `src/routes/api.contact.ts`: endpoint.
- `src/lib/contact.server.test.ts`: pruebas de servidor con proveedor simulado.
- `src/routes/-contacto.test.tsx`: estados del formulario; prefijo excluido del árbol de rutas.
- `scripts/validate-contact.mjs`: prueba del Worker compilado y aislamiento del bundle.
- `CONTACTO-RESEND.md`: este documento.

Modificados:

- `src/routes/contacto.tsx`: envío HTTP, selector, honeypot y estados accesibles, manteniendo diseño.
- `src/router.tsx`: origen al navegar a Contacto.
- `src/routeTree.gen.ts`: generado automáticamente para incluir `/api/contact`.
- `vite.config.ts`: carga privada de variables locales durante desarrollo.
- `.gitignore`: exclusión de archivos privados de entorno.
- `src/test/setup.ts`: compatibilidad de las pruebas existentes con suites en entorno Node.

## Validación y pendientes

Resultados finales: TypeScript sin errores; build correcto; 43 pruebas aprobadas en 5 archivos (15 existentes y 28 nuevas). El verificador del Worker compilado pasó POST válido, honeypot, validación, métodos 405, fallo del proveedor, configuración faltante y aislamiento del bundle cliente. También se probó por HTTP en Vite: GET → 405, POST inválido → 400, honeypot → 200 sin envío y Contacto → 200.

Se prueba el handler compilado de Nitro/Cloudflare bajo Node con bindings simulados; esto no equivale a una prueba en la cuenta Cloudflare. La validación del bundle busca y rechaza referencias a RESEND_API_KEY, API de Resend y configuración de destinatario en el cliente. El build conserva el aviso previo sobre vite-tsconfig-paths.

No se proporcionaron ni incorporaron credenciales reales. Solo existe `.env.example` entre los archivos de entorno del proyecto al realizar la revisión. Git no está disponible en esta sesión: no se certifica el historial ni el índice de Git. Antes de publicar, comprobar `git status` y `git check-ignore .env.local .dev.vars` en un entorno con Git.

Quedan para revisión manual: vista real en navegador, navegación con teclado/lector de pantalla, configurar cuenta y DNS, variables del Worker, envío real y recepción en Gmail. No se ha iniciado otra etapa ni se ha publicado nada.
