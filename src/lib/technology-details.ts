export type ServiceDetail = {
  headline: string;
  audience: string[];
  description: string;
  problemTitle: string;
  problem: string;
  symptoms: string[];
  capabilities: string[];
  useCases: { title: string; description: string; steps?: string[] }[];
  process: { title: string; description: string }[];
  relatedServices: string[];
  note?: { title: string; description: string };
  comparison?: { title: string; description: string; items?: string[] }[];
  feature?: { title: string; description: string; items: string[] };
  useCaseLayout?: "grid";
  cta: { title: string; description: string; label: string };
  seoTitle: string;
};

const steps = (items: [string, string][]) =>
  items.map(([title, description]) => ({ title, description }));
const examples = (items: [string, string][]) => steps(items);

export const technologyDetails: Record<string, ServiceDetail> = {
  "software-digitalizacion": {
    audience: [
      "Trabajas con múltiples planillas que cuesta mantener coordinadas.",
      "La información está dispersa entre documentos y herramientas.",
      "Hay tareas repetitivas que requieren registrar los mismos datos.",
      "El proceso depende demasiado de lo que conoce una sola persona.",
    ],
    headline: "Software adaptado a la forma en que funciona tu empresa.",
    description:
      "Digitalizamos procesos y desarrollamos herramientas que permiten centralizar información, reducir trabajo manual y mejorar la operación.",
    problemTitle: "Cuando la operación depende de información dispersa.",
    problem:
      "Excel, WhatsApp y el correo pueden ser herramientas útiles. Cuando la información se duplica, queda dispersa o depende de una sola persona, pueden empezar a limitar la operación. Evaluamos si tiene sentido digitalizar o construir una solución más adecuada, entendiendo primero el proceso. La solución no siempre es comprar otro software.",
    symptoms: [
      "Múltiples planillas y registros duplicados",
      "Correos, mensajes y documentos dispersos",
      "Formularios en papel y tareas repetitivas",
    ],
    capabilities: [
      "Software empresarial y sistemas internos",
      "Plataformas y aplicaciones web",
      "Formularios y digitalización de procesos",
      "Bases de datos",
      "Integraciones entre herramientas",
      "Páginas web y landing pages cuando corresponda",
    ],
    useCases: examples([
      [
        "Centralizar solicitudes internas",
        "Un registro común para recibir solicitudes, asignar responsables y consultar su estado.",
      ],
      [
        "Registrar inventario y movimientos",
        "Entradas, salidas y consultas de existencias en una herramienta adaptada al proceso.",
      ],
      [
        "Digitalizar formularios en papel",
        "Captura de datos con campos definidos y validaciones para facilitar su revisión.",
      ],
      [
        "Crear un portal",
        "Un espacio para que clientes o trabajadores consulten información según sus permisos.",
      ],
      [
        "Conectar planillas",
        "Reunir información dispersa y definir una fuente compartida para el equipo.",
      ],
      [
        "Gestionar órdenes de trabajo",
        "Registrar requerimientos, responsables y avances de trabajos operativos o administrativos.",
      ],
    ]),
    useCaseLayout: "grid",
    process: steps([
      ["Entender", "Observamos el recorrido de la información y las tareas de quienes la usan."],
      ["Diseñar", "Definimos pantallas, permisos y un alcance que pueda validarse con el equipo."],
      [
        "Implementar",
        "Desarrollamos por etapas y comprobamos los flujos con ejemplos del proceso.",
      ],
      ["Acompañar", "Apoyamos la puesta en marcha y acordamos ajustes según el uso."],
    ]),
    relatedServices: ["ia-automatizacion", "data-business-intelligence", "consultoria-tecnologica"],
    cta: {
      title: "¿Hay un proceso de tu empresa que todavía depende demasiado de tareas manuales?",
      description: "Cuéntanos cómo funciona y evaluemos qué conviene digitalizar.",
      label: "Cuéntanos tu proceso",
    },
    seoTitle: "Software y digitalización para empresas | Fraxler",
  },
  "ia-automatizacion": {
    audience: [
      "Existen tareas repetitivas con pasos que pueden definirse.",
      "Se copia información manualmente entre sistemas.",
      "El equipo dedica tiempo a clasificar o buscar datos.",
      "Distintas herramientas no están conectadas.",
    ],
    headline: "IA aplicada a procesos reales.",
    description:
      "Integramos inteligencia artificial y automatización para reducir tareas manuales, conectar herramientas y ayudar a los equipos a trabajar de forma más eficiente.",
    problemTitle: "El trabajo se acumula entre una herramienta y otra.",
    problem:
      "Copiar información, clasificar correos o buscar respuestas en documentos puede ocupar tiempo que el equipo necesita para otras tareas. Identificamos dónde una integración, una regla de automatización o una herramienta de IA puede ayudar, y dónde sigue siendo necesaria la revisión humana.",
    symptoms: [
      "Consultas que se clasifican y derivan manualmente",
      "Documentos que requieren extraer y registrar información",
      "Conocimiento interno difícil de encontrar",
    ],
    capabilities: [
      "Diagnóstico de oportunidades de IA",
      "Automatización de procesos y workflows",
      "Integraciones entre herramientas",
      "Asistentes empresariales y bases de conocimiento",
      "Procesamiento documental y clasificación de información",
      "Automatización de correos",
      "Automatización comercial",
      "IA aplicada a procesos internos",
    ],
    note: {
      title: "No todo necesita IA.",
      description:
        "Antes de implementar una herramienta analizamos el proceso, la información disponible y el beneficio esperado. La tecnología debe resolver una necesidad real. Definimos qué datos pueden utilizarse, quién puede acceder y en qué pasos una persona debe validar el resultado.",
    },
    useCases: [
      {
        title: "Organización de consultas",
        description:
          "Una consulta puede llegar al responsable adecuado con su registro y seguimiento definidos.",
        steps: ["Consulta", "Clasificación", "Registro", "Asignación", "Seguimiento"],
      },
      {
        title: "Información documental",
        description:
          "Extraer datos de un documento y revisarlos antes de incorporarlos al sistema de trabajo.",
        steps: ["Documento", "Extracción de información", "Validación", "Registro", "Notificación"],
      },
      {
        title: "Consulta de conocimiento interno",
        description:
          "Ayudar al trabajador a encontrar respuestas basadas en documentación empresarial autorizada, con referencias y revisión cuando corresponda.",
        steps: [
          "Documentación interna",
          "Base de conocimiento",
          "Asistente",
          "Consulta del trabajador",
          "Respuesta basada en información empresarial",
        ],
      },
      {
        title: "Gestión de correos",
        description: "Organizar mensajes entrantes y preparar tareas para su revisión y atención.",
        steps: ["Correo recibido", "Clasificación", "Resumen", "Derivación", "Creación de tarea"],
      },
    ],
    process: steps([
      [
        "Entendemos el proceso",
        "Revisamos tareas, responsables, herramientas y datos disponibles.",
      ],
      [
        "Identificamos oportunidades",
        "Diferenciamos las tareas repetitivas de las que requieren criterio humano.",
      ],
      [
        "Evaluamos impacto y complejidad",
        "Contrastamos utilidad, esfuerzo, costos y riesgos antes de priorizar.",
      ],
      ["Diseñamos", "Definimos el flujo, las integraciones y los puntos de validación."],
      ["Implementamos", "Probamos un alcance concreto con datos y accesos acordados."],
      ["Medimos", "Revisamos errores y utilidad para decidir los siguientes ajustes."],
    ]),
    relatedServices: [
      "software-digitalizacion",
      "data-business-intelligence",
      "consultoria-tecnologica",
    ],
    cta: {
      title: "¿Hay tareas que tu equipo sigue haciendo manualmente?",
      description: "Conversemos sobre el proceso y evaluemos si tiene sentido automatizarlo.",
      label: "Conversemos sobre tu proceso",
    },
    seoTitle: "IA y automatización para empresas | Fraxler",
  },
  "data-business-intelligence": {
    audience: [
      "Los reportes requieren reunir datos de distintas planillas.",
      "Actualizar indicadores exige trabajo manual frecuente.",
      "Cuesta comparar resultados con criterios consistentes.",
      "Necesitas una visión más clara de ventas u operación.",
    ],
    headline: "Convierte tus datos en información para decidir.",
    description:
      "Centralizamos, organizamos y visualizamos información para ayudar a comprender mejor lo que ocurre en el negocio.",
    problemTitle: "Tener datos no siempre significa tener visibilidad.",
    problem:
      "Cuando preparar un reporte exige reunir varias planillas y corregir cifras a mano, la información puede llegar tarde o ser difícil de comparar. Trabajamos desde las preguntas del negocio para definir indicadores comprensibles y fuentes que puedan actualizarse.",
    symptoms: [
      "Información repartida entre distintas planillas",
      "Reportes manuales e indicadores difíciles de actualizar",
      "Datos disponibles que no se utilizan para decidir",
    ],
    capabilities: [
      "Power BI y dashboards",
      "SQL y organización de datos",
      "Definición de KPIs",
      "Integración y consolidación de fuentes",
      "Automatización de reportes",
      "Visualización de información",
    ],
    useCases: examples([
      [
        "Dashboard comercial",
        "Reunir indicadores de oportunidades y actividad comercial en una vista común.",
      ],
      [
        "Seguimiento de ventas",
        "Comparar períodos, líneas de producto o canales utilizando criterios acordados.",
      ],
      [
        "Indicadores operacionales",
        "Visualizar tareas pendientes, volúmenes de trabajo y estados del proceso.",
      ],
      [
        "Consolidación de datos",
        "Relacionar registros de distintas fuentes y revisar su consistencia.",
      ],
      [
        "Reportes automáticos",
        "Preparar actualizaciones periódicas según la disponibilidad de las fuentes.",
      ],
    ]),
    process: steps([
      ["Preguntar", "Definimos qué necesita conocer el equipo para tomar decisiones."],
      ["Organizar", "Revisamos fuentes, calidad, criterios y permisos sobre los datos."],
      [
        "Visualizar",
        "Construimos indicadores y reportes que se contrastan con los registros originales.",
      ],
      [
        "Acompañar",
        "Documentamos la actualización y revisamos si las vistas responden al negocio.",
      ],
    ]),
    relatedServices: ["software-digitalizacion", "ia-automatizacion"],
    cta: {
      title: "Tus datos ya existen. El desafío es convertirlos en información útil.",
      description: "Cuéntanos qué necesitas saber y dónde está hoy esa información.",
      label: "Hablemos de tus datos",
    },
    seoTitle: "Business Intelligence y Power BI | Fraxler",
  },
  "cloud-infraestructura": {
    audience: [
      "La conectividad o la configuración de equipos dificulta el trabajo.",
      "Necesitas preparar nuevos computadores o puestos de trabajo.",
      "Los archivos, respaldos o permisos requieren orden.",
      "La infraestructura ha crecido sin una planificación conjunta.",
    ],
    headline: "La tecnología que sostiene tu operación.",
    description:
      "Diseñamos, configuramos y acompañamos la infraestructura necesaria para que personas, equipos y sistemas puedan trabajar correctamente.",
    problemTitle: "La infraestructura creció. La planificación quedó atrás.",
    problem:
      "Agregar computadores, puntos Wi-Fi y herramientas sin una visión conjunta puede generar problemas cotidianos de acceso, conectividad y almacenamiento. Revisamos el entorno para ordenar su configuración y priorizar las mejoras que necesita la operación.",
    symptoms: [
      "Wi-Fi inestable y equipos mal configurados",
      "Información desordenada o sin respaldo",
      "Usuarios y permisos sin criterios claros",
    ],
    capabilities: [
      "Redes, Wi-Fi y conectividad",
      "Routers y switches",
      "Computadores, notebooks y estaciones de trabajo",
      "Monitores y periféricos",
      "Servidores, almacenamiento y respaldos",
      "Microsoft 365, OneDrive y Teams",
      "Usuarios y permisos",
      "Soluciones cloud según la necesidad",
    ],
    feature: {
      title: "Puestos de trabajo listos para operar.",
      description:
        "Workplace Setup: acompañamos la elección y preparación del equipamiento para que cada persona cuente con las herramientas adecuadas para su función.",
      items: [
        "Recomendación de equipamiento según uso y presupuesto",
        "Preparación de nuevos computadores e instalación de software",
        "Configuración de puestos, usuarios y periféricos",
        "Migración de información y comprobación de acceso a archivos",
        "Pruebas de funcionamiento antes de entregar la estación",
      ],
    },
    useCases: examples([
      [
        "Ordenar la conectividad de una oficina",
        "Revisar cobertura, dispositivos y distribución de red antes de proponer cambios.",
      ],
      [
        "Habilitar puestos de trabajo",
        "Preparar equipos, cuentas y herramientas con configuraciones consistentes.",
      ],
      [
        "Organizar archivos compartidos",
        "Estructurar carpetas y permisos para que cada equipo acceda a lo que necesita.",
      ],
      [
        "Preparar respaldos",
        "Definir qué se respalda, dónde se guarda y cómo comprobar su recuperación.",
      ],
    ]),
    process: steps([
      ["Relevar", "Identificamos equipos, conexiones, usuarios y dependencias de la operación."],
      [
        "Planificar",
        "Priorizamos mejoras y acordamos cambios considerando las actividades del negocio.",
      ],
      [
        "Configurar",
        "Implementamos la solución y probamos conectividad, acceso y respaldo según el alcance.",
      ],
      [
        "Documentar",
        "Entregamos criterios de uso y recomendaciones para mantener el entorno ordenado.",
      ],
    ]),
    relatedServices: ["ciberseguridad", "managed-it"],
    cta: {
      title: "Tu infraestructura debería acompañar la operación, no convertirse en un problema.",
      description: "Revisemos qué está dificultando el trabajo de tu equipo.",
      label: "Revisemos tu infraestructura",
    },
    seoTitle: "Infraestructura TI, Cloud y Workplace | Fraxler",
  },
  ciberseguridad: {
    audience: [
      "Se comparten cuentas o hay accesos sin una segunda verificación.",
      "No está claro quién puede acceder a cada recurso.",
      "Necesitas revisar la protección de equipos y respaldos.",
      "El equipo requiere orientación para manejar información y mensajes sospechosos.",
    ],
    headline: "Reducir riesgos empieza por proteger lo esencial.",
    description:
      "Ayudamos a mejorar la seguridad tecnológica mediante controles, buenas prácticas y configuración adecuada de herramientas empresariales.",
    problemTitle: "¿Sabes quién tiene acceso a la información de tu empresa?",
    problem:
      "Las cuentas compartidas, los permisos acumulados y la falta de respaldos pueden dejar información importante expuesta. Empezamos por entender qué se necesita proteger y revisar los controles básicos que el equipo utiliza a diario.",
    symptoms: [
      "Contraseñas débiles, cuentas compartidas y falta de MFA",
      "Permisos excesivos o accesos que ya no corresponden",
      "Información sin respaldo y poca claridad sobre sus responsables",
    ],
    capabilities: [
      "Autenticación multifactor (MFA)",
      "Control de accesos y gestión de permisos",
      "Seguridad de Microsoft 365",
      "Protección de endpoints",
      "Respaldos y configuración segura",
      "Revisión básica de exposición y recomendaciones",
      "Concientización y buenas prácticas para usuarios",
    ],
    useCases: examples([
      [
        "Revisar cuentas y accesos",
        "Identificar usuarios activos, permisos y cuentas que deben retirarse o ajustarse.",
      ],
      [
        "Incorporar MFA",
        "Configurar una segunda verificación y orientar a los usuarios en su uso.",
      ],
      [
        "Ordenar permisos de archivos",
        "Definir accesos según responsabilidades y revisar recursos compartidos.",
      ],
      [
        "Fortalecer prácticas del equipo",
        "Trabajar sobre contraseñas, mensajes sospechosos y manejo de información.",
      ],
    ]),
    process: steps([
      ["Identificar", "Reconocemos información, cuentas y equipos importantes para el negocio."],
      ["Priorizar", "Revisamos controles básicos y definimos las correcciones más necesarias."],
      [
        "Configurar",
        "Aplicamos ajustes acordados y verificamos que el equipo pueda seguir trabajando.",
      ],
      [
        "Orientar",
        "Explicamos prácticas de uso y dejamos recomendaciones para futuras revisiones.",
      ],
    ]),
    relatedServices: ["cloud-infraestructura", "managed-it"],
    cta: {
      title:
        "La seguridad no comienza con una herramienta. Comienza entendiendo qué debemos proteger.",
      description: "Conversemos sobre la información y los accesos que sostienen tu operación.",
      label: "Conversemos sobre tu seguridad",
    },
    seoTitle: "Ciberseguridad para empresas | Fraxler",
  },
  "seguridad-control-acceso": {
    audience: [
      "Necesitas mayor visibilidad sobre zonas de una instalación.",
      "Hay espacios cuyo acceso requiere autorización o registro.",
      "Quieres revisar cómo se graban y consultan los eventos.",
      "Necesitas evaluar cámaras, sensores o controles según el espacio.",
    ],
    headline: "Más visibilidad y control sobre tus espacios.",
    description:
      "Soluciones tecnológicas para supervisar instalaciones, registrar eventos y controlar accesos.",
    problemTitle: "Espacios que necesitan supervisión y accesos definidos.",
    problem:
      "La falta de visibilidad sobre una instalación o de criterios para ingresar a ciertas áreas dificulta el control cotidiano. Evaluamos el espacio, los puntos relevantes y las necesidades de uso antes de definir equipos y configuración.",
    symptoms: [
      "Áreas sin visibilidad suficiente",
      "Accesos que requieren registro o autorización",
      "Grabaciones y alertas difíciles de consultar",
    ],
    capabilities: [
      "Cámaras, CCTV y videovigilancia",
      "Grabación con NVR/DVR y visualización remota",
      "Alarmas y sensores",
      "Control de acceso con RFID o PIN",
      "Biometría cuando corresponda",
      "Cerraduras electrónicas",
    ],
    note: {
      title: "El alcance se define según la instalación.",
      description:
        "Las instalaciones reguladas deberán ejecutarse cumpliendo la normativa y las autorizaciones correspondientes. Antes de intervenir, se revisan los requisitos aplicables al proyecto.",
    },
    useCaseLayout: "grid",
    useCases: examples([
      [
        "Supervisar un local",
        "Definir puntos de cámara y formas de consultar grabaciones según las necesidades del espacio.",
      ],
      [
        "Controlar ingreso a áreas internas",
        "Asignar permisos de acceso a personas autorizadas según horarios y funciones acordados.",
      ],
      [
        "Registrar eventos",
        "Configurar sensores y alarmas para los eventos que se necesita detectar.",
      ],
      ["Consultar a distancia", "Habilitar visualización remota con cuentas y accesos definidos."],
    ]),
    process: steps([
      ["Evaluar el espacio", "Revisamos puntos de supervisión, accesos, energía y conectividad."],
      [
        "Diseñar la solución",
        "Definimos cobertura, equipos y operación prevista junto al cliente.",
      ],
      [
        "Instalar y probar",
        "Implementamos y verificamos imagen, grabación y permisos según el proyecto.",
      ],
      ["Orientar el uso", "Explicamos la consulta de eventos y las tareas de cuidado del sistema."],
    ]),
    relatedServices: ["cloud-infraestructura", "managed-it"],
    cta: {
      title: "Cuéntanos qué necesitas supervisar o controlar.",
      description: "Evaluemos el espacio y la solución que se ajusta a su operación.",
      label: "Cuéntanos qué necesitas proteger",
    },
    seoTitle: "CCTV y control de acceso en Puerto Montt | Fraxler",
  },
  "managed-it": {
    audience: [
      "Tienes varios computadores o usuarios que necesitan soporte.",
      "No existe un responsable TI interno o necesita apoyo adicional.",
      "Los problemas tecnológicos interrumpen la operación.",
      "Necesitas apoyo técnico recurrente o resolver una necesidad puntual.",
    ],
    headline: "Tu tecnología, acompañada de forma continua.",
    description:
      "Soporte, mantenimiento y gestión tecnológica para ayudar a que tu empresa pueda concentrarse en su operación.",
    problemTitle: "Resolver una falla no siempre resuelve su causa.",
    problem:
      "Atendemos necesidades técnicas concretas y también acompañamos a empresas que buscan un entorno más ordenado. Conocer los equipos, usuarios y herramientas permite pasar de reaccionar cuando algo falla a planificar mantenimiento y dar seguimiento a los problemas.",
    symptoms: [
      "Problemas recurrentes sin seguimiento",
      "Configuraciones distintas y documentación dispersa",
      "Usuarios que necesitan orientación para sus herramientas",
    ],
    comparison: [
      {
        title: "Servicios puntuales",
        description:
          "Para resolver una necesidad concreta, revisar un computador o dejar un equipo listo para trabajar.",
        items: [
          "Diagnóstico de computadores y resolución de problemas",
          "Formateo cuando corresponda e instalación y configuración de sistemas operativos",
          "Instalación de programas",
          "Mantenimiento preventivo y optimización",
          "Configuración de impresoras",
          "Migración de información",
          "Instalación de equipos y configuración de usuarios",
          "Soporte remoto o presencial",
        ],
      },
      {
        title: "Acompañamiento continuo",
        description:
          "Para empresas que buscan un socio que conozca su entorno tecnológico y ayude a revisar, mantener, ordenar y resolver según un alcance acordado.",
        items: [
          "Soporte y mantenimiento de computadores",
          "Gestión de usuarios y configuración",
          "Redes y Microsoft 365",
          "Revisión de respaldos",
          "Seguimiento de necesidades y recomendaciones",
          "Continuidad tecnológica según el alcance definido",
        ],
      },
    ],
    capabilities: [
      "Soporte remoto y presencial",
      "Mantenimiento y configuración de computadores",
      "Gestión de usuarios",
      "Redes y herramientas Microsoft 365",
      "Revisión de respaldos",
      "Recomendaciones y continuidad tecnológica",
    ],
    note: {
      title: "Un alcance acordado para tu empresa.",
      description:
        "Los alcances y modalidades se definen según las necesidades de cada empresa. Acordamos los equipos y herramientas incluidos, las modalidades de atención y las tareas de mantenimiento antes de comenzar.",
    },
    useCases: examples([
      [
        "Incorporar un trabajador",
        "Preparar su computador, cuenta y accesos a las herramientas que necesita.",
      ],
      [
        "Ordenar el mantenimiento",
        "Revisar equipos y programar acciones según sus condiciones y uso.",
      ],
      [
        "Dar seguimiento a incidencias",
        "Registrar problemas, acciones realizadas y recomendaciones para futuras revisiones.",
      ],
      [
        "Acompañar cambios",
        "Apoyar ajustes de herramientas, usuarios y equipos conforme evoluciona la operación.",
      ],
    ]),
    process: steps([
      ["Conocer el entorno", "Relevamos usuarios, equipos, herramientas y problemas recurrentes."],
      [
        "Acordar el servicio",
        "Definimos alcance, modalidades de atención y prioridades de trabajo.",
      ],
      ["Acompañar", "Atendemos necesidades y realizamos las tareas de mantenimiento acordadas."],
      ["Revisar", "Compartimos hallazgos y recomendaciones para ordenar los siguientes pasos."],
    ]),
    relatedServices: ["cloud-infraestructura", "ciberseguridad", "consultoria-tecnologica"],
    cta: {
      title: "¿Tu empresa necesita apoyo tecnológico puntual o continuo?",
      description: "Conversemos sobre tu entorno TI.",
      label: "Hablemos de tu entorno TI",
    },
    seoTitle: "Managed IT y soporte TI en Puerto Montt | Fraxler",
  },
  "consultoria-tecnologica": {
    audience: [
      "Estás evaluando invertir en tecnología y necesitas definir prioridades.",
      "Las herramientas actuales no se conectan bien entre sí.",
      "No está claro si conviene adaptar, integrar o desarrollar.",
      "Quieres evaluar oportunidades de digitalización antes de decidir.",
    ],
    headline: "Decidir qué tecnología implementar también requiere estrategia.",
    description:
      "Ayudamos a las empresas a entender su situación tecnológica, identificar oportunidades y definir prioridades antes de invertir.",
    problemTitle: "Más herramientas no siempre significa una mejor operación.",
    problem:
      "Aparece una necesidad y se compra una herramienta. Surge otra y se suma una plataforma. Con el tiempo, los sistemas quedan desconectados y las decisiones se toman con urgencia. La consultoría busca ordenar esas decisiones a partir de los procesos y objetivos del negocio.",
    symptoms: [
      "Plataformas que no se conectan entre sí",
      "Inversiones sin prioridades compartidas",
      "Dudas entre adaptar una herramienta o desarrollar una solución",
    ],
    capabilities: [
      "Diagnóstico tecnológico y revisión de procesos",
      "Evaluación de herramientas",
      "Roadmap y priorización",
      "Digitalización y arquitectura de soluciones",
      "Recomendaciones",
      "Planificación de inversiones e implementación",
      "Identificación de oportunidades de IA y automatización",
    ],
    useCases: examples([
      [
        "Ordenar herramientas existentes",
        "Revisar qué aporta cada plataforma y dónde se duplican tareas o información.",
      ],
      [
        "Planificar una digitalización",
        "Dividir una necesidad amplia en etapas y dependencias que puedan abordarse.",
      ],
      [
        "Evaluar alternativas",
        "Comparar adaptar, integrar o desarrollar según los requerimientos del proceso.",
      ],
      [
        "Priorizar inversiones",
        "Construir una hoja de ruta considerando utilidad, esfuerzo y recursos disponibles.",
      ],
    ]),
    process: steps([
      ["Diagnosticar", "Conocemos los procesos y el estado de las herramientas actuales."],
      ["Priorizar", "Ordenamos necesidades por impacto, urgencia y dependencias."],
      ["Diseñar", "Definimos opciones de solución y sus implicancias para la empresa."],
      ["Planificar", "Acordamos etapas, recursos y criterios de evaluación."],
      [
        "Implementar cuando corresponda",
        "La ejecución se define a partir del diagnóstico y del alcance acordado.",
      ],
    ]),
    relatedServices: [
      "software-digitalizacion",
      "ia-automatizacion",
      "cloud-infraestructura",
      "data-business-intelligence",
    ],
    cta: {
      title: "Antes de invertir en más tecnología, entendamos qué necesita realmente tu empresa.",
      description: "Cuéntanos qué quieres mejorar y qué herramientas estás utilizando hoy.",
      label: "Solicitar diagnóstico",
    },
    seoTitle: "Consultoría tecnológica para empresas | Fraxler",
  },
};
