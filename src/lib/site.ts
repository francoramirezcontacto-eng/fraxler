import psychologistHome from "@/assets/ps1.png";
import psychologistBooking from "@/assets/ps2.png";
import psychologistContact from "@/assets/ps3.png";
import psychologistContent from "@/assets/ps4.png";
import operationOverview from "@/assets/1.png";
import operationOrders from "@/assets/2.png";
import operationPlanning from "@/assets/3.png";
import operationClients from "@/assets/4.png";
import operationTeam from "@/assets/5.png";
import operationReports from "@/assets/6.png";
import inventoryDashboard from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_21_49 p.m.png";
import inventoryProducts from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_03 p.m.png";
import inventoryDetail from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_09 p.m.png";
import inventoryPurchases from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_20 p.m.png";
import inventoryStock from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_28 p.m.png";
import inventorySuppliers from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_38 p.m.png";
import inventoryMovements from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_47 p.m.png";
import inventoryReports from "@/assets/Imagen de ChatGPT 18 oct 2026, 06_22_53 p.m.png";
import {
  Code2, Workflow, BarChart3, Network, ShieldCheck, LifeBuoy, TrendingUp, Camera, LockKeyhole, Compass,
  type LucideIcon,
} from "lucide-react";

export const CONTACT = {
  phone: "+56 9 5405 1814",
  phoneRaw: "56954051814",
  email: "francoramirez.contacto@gmail.com",
  web: "fraxler.cl",
  instagram: "https://www.instagram.com/fraxler.cl/",
  city: "Puerto Montt, Chile",
  whatsapp: "https://wa.me/56954051814?text=" + encodeURIComponent("Hola Fraxler, quiero conversar sobre un proyecto."),
};

export type Solution = {
  slug: string; title: string; desc: string; items: string[]; icon: LucideIcon;
  concepts?: string[]; emphasis?: "featured" | "ai"; note?: string;
};

export const TECHNOLOGY = {
  title: "Tecnología para que tu empresa funcione mejor.",
  description: "Diseñamos, implementamos y acompañamos soluciones tecnológicas adaptadas a los procesos, infraestructura y necesidades reales de cada empresa.",
};

export const TECHNOLOGY_SOLUTIONS: Solution[] = [
  { slug: "software", title: "Software & Digitalización", icon: Code2, emphasis: "featured",
    desc: "Transformamos procesos manuales y herramientas dispersas en soluciones digitales más simples, centralizadas y adaptadas a la operación de cada empresa.",
    concepts: ["Sistemas internos", "Plataformas web", "Procesos digitales", "Integraciones"],
    items: ["Software empresarial", "Sistemas internos", "Plataformas y aplicaciones web", "Digitalización de procesos", "Bases de datos", "Integraciones", "Páginas web", "Formularios y herramientas internas"] },
  { slug: "automatizacion", title: "IA & Automatización", icon: Workflow, emphasis: "ai",
    desc: "Integramos inteligencia artificial y automatización en procesos empresariales para reducir tareas manuales, conectar herramientas y ayudar a los equipos a trabajar de forma más eficiente.",
    concepts: ["Automatización", "Asistentes", "Integraciones", "IA aplicada"],
    note: "Analizamos tus procesos antes de recomendar qué automatizar o dónde incorporar IA.",
    items: ["Automatización de procesos", "Workflows e integraciones", "Asistentes empresariales", "Procesamiento documental", "Automatización de correos", "Clasificación de información", "Bases de conocimiento", "Automatización comercial", "IA aplicada a operaciones"] },
  { slug: "data", title: "Data & Business Intelligence", icon: BarChart3,
    desc: "Transformamos datos dispersos en información útil para comprender mejor el negocio y apoyar la toma de decisiones.",
    concepts: ["Power BI", "SQL", "Indicadores", "Reportes"],
    items: ["Power BI", "Dashboards", "SQL", "KPIs", "Reportes", "Integración de datos", "Automatización de reportes", "Visualización de información"] },
  { slug: "infraestructura", title: "Cloud, Infraestructura & Workplace", icon: Network,
    desc: "Diseñamos y acompañamos la infraestructura tecnológica necesaria para que equipos, sistemas y personas puedan trabajar de forma segura y eficiente.",
    concepts: ["Redes", "Cloud", "Microsoft 365", "Equipos"],
    items: ["Redes, Wi-Fi y conectividad", "Routers y switches", "Computadores y estaciones de trabajo", "Servidores", "Almacenamiento y respaldos", "Cloud", "Microsoft 365, OneDrive y Teams", "Gestión de usuarios y permisos"] },
  { slug: "ciberseguridad", title: "Ciberseguridad", icon: LockKeyhole,
    desc: "Ayudamos a reducir riesgos tecnológicos mediante buenas prácticas, protección de accesos, respaldos y configuración segura de herramientas empresariales.",
    concepts: ["MFA", "Accesos", "Endpoints", "Respaldos"],
    items: ["Autenticación multifactor (MFA)", "Gestión de accesos y permisos", "Seguridad de Microsoft 365", "Protección de endpoints", "Respaldos", "Buenas prácticas y configuración segura", "Revisión básica de exposición", "Concientización de usuarios"] },
  { slug: "seguridad", title: "Seguridad & Control de Acceso", icon: ShieldCheck,
    desc: "Implementamos soluciones tecnológicas para mejorar la protección, supervisión y control de espacios físicos.",
    concepts: ["CCTV", "Alarmas", "Sensores", "Control de acceso"],
    items: ["Cámaras, CCTV y videovigilancia", "Grabación y visualización remota", "Alarmas y sensores", "Control de acceso", "RFID y PIN", "Biometría cuando corresponda", "Cerraduras inteligentes"] },
  { slug: "soporte", title: "Managed IT", icon: LifeBuoy, emphasis: "featured",
    desc: "Acompañamos a las empresas en la gestión, soporte y continuidad de su entorno tecnológico.",
    concepts: ["Soporte TI", "Mantenimiento", "Usuarios", "Continuidad"],
    items: ["Soporte remoto y presencial", "Usuarios y computadores", "Redes", "Microsoft 365", "Configuración y mantenimiento", "Respaldos", "Asesoría", "Continuidad tecnológica"] },
  { slug: "consultoria", title: "Consultoría & Estrategia Tecnológica", icon: Compass,
    desc: "Ayudamos a las empresas a entender su situación tecnológica, identificar oportunidades de mejora y definir prioridades antes de invertir.",
    concepts: ["Diagnóstico", "Prioridades", "Roadmap", "Soluciones"],
    note: "Diagnosticar → Priorizar → Diseñar → Implementar.",
    items: ["Diagnóstico tecnológico", "Revisión de procesos", "Evaluación de herramientas", "Roadmap tecnológico", "Digitalización", "Análisis de oportunidades", "Planificación de inversiones", "Recomendaciones y arquitectura de soluciones"] },
];

export const AI_DIAGNOSIS = {
  title: "Diagnóstico de oportunidades de IA",
  status: "En preparación",
  description: "Un servicio para entender procesos, identificar tareas repetitivas e información disponible, detectar oportunidades, evaluar impacto y complejidad y proponer una hoja de ruta.",
};

// Shared capabilities can later connect Technology to Growth without duplicating services.
export const AI_CONNECTIONS = {
  technology: ["Automatización documental", "Asistentes internos", "Bases de conocimiento", "Análisis de información", "Workflows"],
  growth: ["Clasificación de leads", "Seguimiento", "Análisis de campañas", "Automatización de respuestas", "Resúmenes comerciales"],
};

export const GROWTH_SOLUTIONS: Solution[] = [  { slug: "marketing", title: "Marketing & Growth", icon: TrendingUp,
    desc: "Creamos estrategias digitales orientadas a aumentar visibilidad, generar oportunidades y apoyar el crecimiento comercial.",
    items: ["Estrategia de marketing", "Meta Ads", "Redes sociales", "Campañas", "Generación de leads", "Posicionamiento", "Landing pages", "Analítica", "Embudos digitales"] },
  { slug: "contenido", title: "Producción de contenido", icon: Camera,
    desc: "Creamos contenido profesional para mostrar productos, servicios y marcas.",
    items: ["Fotografía", "Videos comerciales", "Reels", "TikTok", "Edición", "Voz en off", "Contenido para campañas", "Producción audiovisual", "UGC y talentos cuando corresponda"] },
];

export const SOLUTIONS: Solution[] = [...TECHNOLOGY_SOLUTIONS, ...GROWTH_SOLUTIONS];

export const PROCESS = [
  ["Conversamos", "Conocemos la empresa, sus necesidades y objetivos."],
  ["Diagnosticamos", "Identificamos problemas, oportunidades y procesos que pueden mejorarse."],
  ["Diseñamos", "Definimos una solución realista adaptada al negocio."],
  ["Implementamos", "Ejecutamos el proyecto y acompañamos al cliente."],
  ["Medimos y mejoramos", "Evaluamos resultados y buscamos nuevas oportunidades de mejora."],
] as const;

export const SECTORS = ["PYMES", "Comercio", "Automotoras", "Inmobiliarias", "Restaurantes", "Profesionales", "Clínicas", "Construcción", "Logística", "Servicios", "Empresas operativas"];

export const FLOW = ["Contenido", "Publicidad", "Landing Page", "WhatsApp / Formulario", "CRM", "Automatización", "Seguimiento", "Datos y resultados"];

export type Project = {
  category: string;
  title: string;
  status: "publicado" | "proximamente" | "demo" | "concepto";
  problem?: string;
  solution?: string;
  tech?: string[];
  result?: string;
  image?: string;
  gallery?: { src: string; caption: string }[];
  summary?: string;
  features?: string[];
};

const operationShots = [
  { src: operationOverview, caption: "Panorama general de la operación" },
  { src: operationOrders, caption: "Órdenes de trabajo y seguimiento" },
  { src: operationPlanning, caption: "Planificación semanal del equipo" },
  { src: operationClients, caption: "Gestión de clientes" },
  { src: operationTeam, caption: "Personal y carga de trabajo" },
  { src: operationReports, caption: "Reportes operacionales" },
];

// Add real projects here. Do not add invented projects, clients or metrics.
export const PROJECTS: Project[] = [
  {
    category: "Desarrollo Web",
    title: "Sitio web del Ps. Juan Sebastián Ramírez Serón",
    status: "publicado",
    image: psychologistHome,
    gallery: [
      { src: psychologistBooking, caption: "Reserva de citas: modalidad de atención y calendario" },
      { src: psychologistContact, caption: "Contacto, horarios y ubicación de la consulta" },
      { src: psychologistContent, caption: "Ventanas de contenido informativo sobre salud mental" },
    ],
    summary: "Presentación profesional y experiencia de contacto para un psicólogo clínico en Puerto Varas.",
    solution: "Sitio web con presentación del profesional, información de servicios, una interfaz para solicitar citas y canales de contacto.",
    features: [
      "Perfil profesional y modalidades de atención presencial y por videoconsulta.",
      "Interfaz de reserva con selección de modalidad y fecha.",
      "Sección de contacto con correo, WhatsApp, horarios y mapa de ubicación.",
      "Contenido informativo en ventanas sobre temas de salud mental.",
    ],
  },
  {
    category: "Software & Digitalización",
    title: "Plataforma de Gestión Operacional",
    status: "demo",
    image: operationOverview,
    gallery: operationShots.slice(1),
    summary: "Sistema desarrollado por Fraxler para mostrar cómo una empresa de servicios puede centralizar órdenes de trabajo, planificación, clientes, técnicos y reportería en una sola plataforma.",
    features: ["Panorama de la operación y seguimiento de órdenes de trabajo.", "Planificación semanal y distribución de trabajos entre técnicos.", "Gestión de clientes y personal en una misma plataforma.", "Reportes operacionales con filtros e indicadores de actividad."],
  },
  {
    category: "Software & Digitalización",
    title: "InventarioPlus · Gestión de Inventario y Compras",
    status: "concepto",
    image: inventoryDashboard,
    gallery: [
      { src: inventoryProducts, caption: "Catálogo de productos, stock y precios" },
      { src: inventoryDetail, caption: "Ficha de producto e historial de movimientos" },
      { src: inventoryStock, caption: "Inventario por bodega y alertas de reposición" },
      { src: inventoryPurchases, caption: "Órdenes de compra y estados de recepción" },
      { src: inventorySuppliers, caption: "Directorio de proveedores y contactos" },
      { src: inventoryMovements, caption: "Registro de entradas y salidas de inventario" },
      { src: inventoryReports, caption: "Reportes de compras, movimientos e inventario" },
    ],
    summary: "Propuesta de plataforma para centralizar productos, existencias por bodega, proveedores y compras, con una visión conjunta del abastecimiento y los movimientos de inventario.",
    features: [
      "Panel general con indicadores de stock y productos que requieren reposición.",
      "Catálogo y fichas de productos con existencias, precios e historial.",
      "Vistas de inventario por bodega, órdenes de compra y proveedores.",
      "Consulta de movimientos y reportes con filtros por período.",
    ],
  },
  { category: "Seguridad electrónica", title: "Implementación de sistema de cámaras para comercio", status: "proximamente" },
  { category: "Marketing & Contenido", title: "Espacio para futuros trabajos audiovisuales y campañas", status: "proximamente" },
];
