import {
  BarChart3,
  Camera,
  Compass,
  Megaphone,
  Target,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { TECHNOLOGY_SOLUTIONS } from "./site";
import { technologyDetails, type ServiceDetail } from "./technology-details";
import { growthDetails } from "./growth-details";

export type ServiceCategory = "technology" | "growth";
export type Service = {
  slug: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  description: string;
  keywords: string[];
  icon: LucideIcon;
  capabilities: string[];
  legacySlug?: string;
  detail?: ServiceDetail;
  seo: { title: string; description: string; canonical: string };
};

const technologySlugs: Record<string, string> = {
  software: "software-digitalizacion",
  automatizacion: "ia-automatizacion",
  data: "data-business-intelligence",
  infraestructura: "cloud-infraestructura",
  ciberseguridad: "ciberseguridad",
  seguridad: "seguridad-control-acceso",
  soporte: "managed-it",
  consultoria: "consultoria-tecnologica",
};

function withSeo(service: Omit<Service, "seo">): Service {
  return {
    ...service,
    seo: {
      title: `${service.title} | FRAXLER`,
      description: service.shortDescription,
      canonical: `https://fraxler.cl/servicios/${service.slug}`,
    },
  };
}

// Existing content remains shared with the current Home until its dedicated stage.
export const technologyServices: Service[] = TECHNOLOGY_SOLUTIONS.map((service) => {
  const slug = technologySlugs[service.slug] ?? service.slug;
  const detail = technologyDetails[slug];
  if (!detail) throw new Error(`Missing Technology content: ${slug}`);
  const result = withSeo({
    slug: technologySlugs[service.slug] ?? service.slug,
    legacySlug: service.slug,
    category: "technology",
    title: service.title,
    shortDescription: service.desc,
    description: detail.description,
    keywords: service.concepts ?? [],
    icon: service.icon,
    capabilities: detail.capabilities,
    detail,
  });
  result.seo.title = detail.seoTitle;
  result.seo.description = detail.description;
  return result;
});

function growth(
  slug: string,
  title: string,
  icon: LucideIcon,
  description: string,
  keywords: string[],
  capabilities: string[],
): Service {
  const detail = growthDetails[slug];
  if (!detail) throw new Error(`Missing Growth content: ${slug}`);
  const result = withSeo({
    slug,
    category: "growth",
    title,
    icon,
    shortDescription: description,
    description,
    keywords,
    capabilities,
  });
  return {
    ...result,
    description: detail.description,
    capabilities: detail.capabilities,
    detail,
    seo: { ...result.seo, title: detail.seoTitle, description: detail.description },
  };
}

export const growthServices: Service[] = [
  growth(
    "estrategia-growth",
    "Estrategia",
    Compass,
    "Definimos prioridades comerciales y un plan de acción alineado con los objetivos de tu empresa.",
    ["Diagnóstico", "Audiencias", "Propuesta de valor", "Plan de acción"],
    [
      "Revisión de presencia digital",
      "Definición de audiencias y propuesta de valor",
      "Priorización de canales y acciones",
    ],
  ),
  growth(
    "marketing-digital",
    "Marketing Digital",
    TrendingUp,
    "Conectamos presencia digital, comunicación y canales para acercar tu empresa a sus clientes.",
    ["Presencia digital", "Canales", "Redes sociales", "Posicionamiento"],
    [
      "Planificación de canales digitales",
      "Gestión de contenidos y redes sociales",
      "Coordinación de acciones de marketing",
    ],
  ),
  growth(
    "contenido-produccion",
    "Contenido & Producción",
    Camera,
    "Creamos piezas visuales y audiovisuales para presentar tus productos, servicios y marca.",
    ["Fotografía", "Video", "Reels", "Edición"],
    [
      "Fotografía de productos y servicios",
      "Videos comerciales y contenido para redes",
      "Edición de piezas para campañas",
    ],
  ),
  growth(
    "publicidad-digital",
    "Publicidad Digital",
    Megaphone,
    "Planificamos y ajustamos campañas para llegar a audiencias relevantes con una inversión definida.",
    ["Campañas", "Meta Ads", "Audiencias", "Medición"],
    [
      "Definición de objetivos y presupuesto",
      "Configuración de campañas y audiencias",
      "Revisión de rendimiento y ajustes",
    ],
  ),
  growth(
    "generacion-leads",
    "Generación de Leads",
    Target,
    "Diseñamos recorridos que facilitan el contacto de potenciales clientes con tu equipo comercial.",
    ["Landing pages", "Formularios", "WhatsApp", "Embudos"],
    [
      "Diseño de páginas de captación",
      "Conexión de formularios y canales de contacto",
      "Organización de oportunidades para seguimiento",
    ],
  ),
  growth(
    "automatizacion-comercial",
    "Automatización Comercial",
    Workflow,
    "Conectamos consultas, herramientas y seguimiento para reducir tareas repetitivas en el proceso comercial.",
    ["CRM", "Integraciones", "Seguimiento", "Workflows"],
    [
      "Integración de formularios con CRM",
      "Notificaciones y asignación de consultas",
      "Flujos de seguimiento y recordatorios",
    ],
  ),
  growth(
    "analitica",
    "Analítica",
    BarChart3,
    "Organizamos indicadores de marketing y ventas para entender el recorrido comercial y orientar decisiones.",
    ["Indicadores", "Conversiones", "Reportes", "Dashboards"],
    [
      "Definición de indicadores relevantes",
      "Configuración de medición de conversiones",
      "Reportes de campañas y oportunidades",
    ],
  ),
];

export const services = [...technologyServices, ...growthServices];
export const serviceGroups = [
  {
    id: "technology",
    title: "FRAXLER TECHNOLOGY",
    description: "Tecnología para operar mejor.",
    services: technologyServices,
  },
  {
    id: "growth",
    title: "FRAXLER GROWTH",
    description: "Estrategia y ejecución para crecer.",
    services: growthServices,
  },
] as const;

export const getService = (slug: string) => services.find((service) => service.slug === slug);

export function serviceLink(service: Service) {
  return service.detail
    ? { to: "/servicios/$slug" as const, params: { slug: service.slug } }
    : { to: "/soluciones" as const, hash: service.slug };
}

export function legacyServiceLink(slug: string) {
  const growthSlugs: Record<string, string> = {
    marketing: "marketing-digital",
    contenido: "contenido-produccion",
  };
  const service =
    technologyServices.find((item) => item.legacySlug === slug) ??
    getService(growthSlugs[slug] ?? slug);
  return service ? serviceLink(service) : { to: "/servicios" as const, hash: slug };
}
