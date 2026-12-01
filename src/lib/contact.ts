export const CONTACT_SERVICES = [
  "Software & Digitalización", "IA & Automatización", "Data & Business Intelligence",
  "Cloud, Infraestructura & Workplace", "Ciberseguridad", "Seguridad & Control de Acceso",
  "Managed IT / Soporte TI", "Consultoría Tecnológica", "Estrategia Growth",
  "Marketing Digital", "Contenido & Producción", "Publicidad Digital", "Generación de Leads",
  "Automatización Comercial", "Analítica", "No estoy seguro / Quiero conversar",
] as const;

// Only a pathname is retained: no query strings, personal data or external URLs.
export function contactSource(value: unknown): string {
  return typeof value === "string" && value.length <= 300 && /^\/(?!\/)[\w/-]*$/.test(value)
    ? value : "/contacto";
}

export const CONTACT_SOURCE_KEY = "fraxler-contact-source";
