import {
  Anchor,
  BriefcaseBusiness,
  Building2,
  Car,
  Fish,
  GraduationCap,
  HardHat,
  HeartPulse,
  Hotel,
  Landmark,
  Package,
  Scale,
  Settings,
  Ship,
  Store,
  Truck,
  Utensils,
  Waves,
  type LucideIcon,
} from "lucide-react";

export type Industry = {
  slug: string;
  title: string;
  description: string;
  icon: LucideIcon;
  group: "productive" | "business" | "commerce" | "operations";
  solutions: string[];
  priority?: boolean;
};

// Slugs also provide stable anchors and can support future industry detail pages.
export const industries: Industry[] = [
  {
    slug: "acuicultura",
    title: "Acuicultura & Salmonicultura",
    group: "productive",
    icon: Fish,
    priority: true,
    description:
      "Información operativa, registros y coordinación entre equipos y centros de trabajo.",
    solutions: ["software-digitalizacion", "data-business-intelligence", "cloud-infraestructura"],
  },
  {
    slug: "pesca",
    title: "Pesca & Procesamiento de Alimentos",
    group: "productive",
    icon: Waves,
    priority: true,
    description:
      "Digitalización de registros de producción e indicadores para apoyar la planificación.",
    solutions: ["software-digitalizacion", "data-business-intelligence", "managed-it"],
  },
  {
    slug: "manufactura",
    title: "Industria & Manufactura",
    group: "productive",
    icon: Settings,
    description:
      "Procesos internos conectados e información útil para gestionar recursos y producción.",
    solutions: ["software-digitalizacion", "ia-automatizacion", "data-business-intelligence"],
  },
  {
    slug: "construccion",
    title: "Construcción & Ingeniería",
    group: "productive",
    icon: HardHat,
    description:
      "Organización documental, colaboración y seguimiento de actividades de obra y oficina.",
    solutions: ["cloud-infraestructura", "software-digitalizacion", "seguridad-control-acceso"],
  },
  {
    slug: "servicios-acuicolas",
    title: "Servicios Acuícolas",
    group: "operations",
    icon: Anchor,
    priority: true,
    description:
      "Coordinación de servicios en terreno, órdenes de trabajo e información de clientes.",
    solutions: ["software-digitalizacion", "cloud-infraestructura", "managed-it"],
  },
  {
    slug: "servicios-maritimos",
    title: "Servicios Marítimos & Portuarios",
    group: "operations",
    icon: Ship,
    priority: true,
    description:
      "Herramientas para apoyar la coordinación operativa y el intercambio de documentación.",
    solutions: ["software-digitalizacion", "cloud-infraestructura", "ciberseguridad"],
  },
  {
    slug: "logistica",
    title: "Logística & Transporte",
    group: "operations",
    icon: Truck,
    priority: true,
    description:
      "Seguimiento de tareas, centralización de registros y reportes para la operación logística.",
    solutions: ["software-digitalizacion", "data-business-intelligence", "ia-automatizacion"],
  },
  {
    slug: "pymes",
    title: "PYMES & Empresas de Servicios",
    group: "operations",
    icon: Package,
    description:
      "Herramientas prácticas para ordenar la operación, acompañar equipos y captar oportunidades.",
    solutions: ["managed-it", "marketing-digital", "automatizacion-comercial"],
  },
  {
    slug: "servicios-profesionales",
    title: "Servicios Profesionales",
    group: "business",
    icon: BriefcaseBusiness,
    description:
      "Presencia digital, organización de consultas y herramientas de colaboración para equipos.",
    solutions: ["software-digitalizacion", "generacion-leads", "cloud-infraestructura"],
  },
  {
    slug: "legal",
    title: "Legal & Abogacía",
    group: "business",
    icon: Scale,
    description:
      "Organización documental y accesos para apoyar el trabajo de estudios y profesionales.",
    solutions: ["cloud-infraestructura", "ciberseguridad", "ia-automatizacion"],
  },
  {
    slug: "finanzas",
    title: "Finanzas & Contabilidad",
    group: "business",
    icon: Landmark,
    description:
      "Consolidación de información y automatización de tareas administrativas y reportes.",
    solutions: ["data-business-intelligence", "ia-automatizacion", "ciberseguridad"],
  },
  {
    slug: "salud",
    title: "Salud & Profesionales Clínicos",
    group: "business",
    icon: HeartPulse,
    description:
      "Presentación de servicios y canales de contacto para consultas y centros de atención.",
    solutions: ["software-digitalizacion", "contenido-produccion", "managed-it"],
  },
  {
    slug: "educacion",
    title: "Educación & Capacitación",
    group: "business",
    icon: GraduationCap,
    description:
      "Herramientas para difundir programas, gestionar consultas y facilitar la colaboración.",
    solutions: ["cloud-infraestructura", "software-digitalizacion", "generacion-leads"],
  },
  {
    slug: "retail",
    title: "Retail & Comercio",
    group: "commerce",
    icon: Store,
    description:
      "Visibilidad de productos, campañas y herramientas para apoyar la gestión comercial.",
    solutions: ["publicidad-digital", "contenido-produccion", "seguridad-control-acceso"],
  },
  {
    slug: "automotoras",
    title: "Automotoras & Movilidad",
    group: "commerce",
    icon: Car,
    description:
      "Presentación de oferta y conexión de consultas digitales con seguimiento comercial.",
    solutions: ["generacion-leads", "automatizacion-comercial", "contenido-produccion"],
  },
  {
    slug: "inmobiliario",
    title: "Inmobiliario",
    group: "commerce",
    icon: Building2,
    description:
      "Contenido de propiedades, captación de interesados y organización de oportunidades.",
    solutions: ["contenido-produccion", "publicidad-digital", "automatizacion-comercial"],
  },
  {
    slug: "gastronomia",
    title: "Restaurantes & Gastronomía",
    group: "commerce",
    icon: Utensils,
    description:
      "Comunicación visual y presencia digital para acercar la oferta a nuevos públicos.",
    solutions: ["contenido-produccion", "marketing-digital", "analitica"],
  },
  {
    slug: "turismo",
    title: "Hotelería & Turismo",
    group: "commerce",
    icon: Hotel,
    description:
      "Presentación de experiencias y canales digitales que faciliten consultas y solicitudes.",
    solutions: ["software-digitalizacion", "estrategia-growth", "publicidad-digital"],
  },
];

export const industryGroups = [
  {
    id: "productive",
    title: "Industrias productivas",
    description: "Procesos, producción e información operativa.",
  },
  {
    id: "operations",
    title: "Operaciones & Logística",
    description: "Coordinación de equipos, servicios y movimiento de recursos.",
  },
  {
    id: "business",
    title: "Servicios empresariales",
    description: "Conocimiento, colaboración y atención a personas y empresas.",
  },
  {
    id: "commerce",
    title: "Comercio & Crecimiento",
    description: "Visibilidad, oportunidades y seguimiento comercial.",
  },
] as const;

// Navigation selection preserves the full catalog and its existing anchors.
const menuSlugs = {
  productive: ["acuicultura", "pesca", "servicios-acuicolas", "manufactura", "construccion"],
  operations: ["logistica", "servicios-maritimos"],
  business: ["servicios-profesionales", "legal", "finanzas", "salud", "educacion"],
  commerce: ["retail", "automotoras", "inmobiliario", "gastronomia", "turismo"],
} as const;

export const industryMenuGroups = industryGroups.map((group) => ({
  ...group,
  industries: menuSlugs[group.id].map((slug) => {
    const industry = industries.find((item) => item.slug === slug);
    if (!industry) throw new Error(`Unknown industry in navigation: ${slug}`);
    return industry;
  }),
}));
