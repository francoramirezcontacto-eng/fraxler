import type { ServiceDetail } from "./technology-details";

const entries = (items: [string, string][]) =>
  items.map(([title, description]) => ({ title, description }));

export const growthDetails: Record<string, ServiceDetail> = {
  "estrategia-growth": {
    headline: "Crecer también requiere estrategia.",
    description:
      "Analizamos tu negocio, tus objetivos, clientes y proceso comercial antes de decidir qué acciones de marketing tienen sentido.",
    problemTitle: "Las acciones necesitan una dirección compartida.",
    problem:
      "Publicar, lanzar promociones o contratar herramientas sin definir qué se quiere conseguir puede dispersar el esfuerzo. Revisamos quién es el cliente, qué ofrece la empresa, cómo llega una oportunidad y qué sucede después de recibirla. Así podemos priorizar acciones e indicadores con sentido para el negocio.",
    symptoms: [
      "Acciones que no responden a un objetivo definido",
      "Dudas sobre qué canal o audiencia priorizar",
      "Consultas sin un proceso de atención y medición claro",
    ],
    note: {
      title: "No partimos por publicar. Partimos por entender el negocio.",
      description:
        "Estrategia para hacer crecer tu empresa: conectamos objetivos, propuesta de valor y proceso comercial antes de decidir dónde invertir tiempo y recursos.",
    },
    feature: {
      title: "Estrategia para hacer crecer tu empresa.",
      description:
        "Una dirección compartida conecta las acciones de marketing con el trabajo comercial y su revisión.",
      items: [
        "Estrategia: definir objetivos y prioridades",
        "Visibilidad: comunicar una propuesta clara",
        "Captación: facilitar la llegada de consultas",
        "Conversión: acompañar la decisión de contacto",
        "Seguimiento: dar continuidad a las oportunidades",
        "Medición: observar indicadores relevantes",
        "Optimización: ajustar con información disponible",
      ],
    },
    capabilities: [
      "Diagnóstico comercial y digital",
      "Análisis de presencia actual",
      "Definición de objetivos y cliente objetivo",
      "Propuesta de valor",
      "Análisis del proceso comercial",
      "Estrategia de canales y planificación de acciones",
      "Definición de indicadores",
      "Roadmap de crecimiento digital",
    ],
    audience: [
      "Realizas acciones de marketing sin una estrategia clara.",
      "No sabes qué canal priorizar.",
      "Inviertes tiempo o dinero sin saber qué funciona.",
      "Quieres ordenar cómo tu empresa consigue nuevas oportunidades.",
    ],
    useCases: entries([
      [
        "Antes de invertir en publicidad",
        "Revisar oferta, audiencia y recorrido comercial para decidir si una campaña tiene sentido.",
      ],
      [
        "Entender la llegada de consultas",
        "Examinar cómo se presenta la propuesta y qué pasos debe seguir alguien para contactar.",
      ],
      [
        "Preparar un lanzamiento",
        "Definir mensajes, canales y acciones para presentar un servicio con un objetivo concreto.",
      ],
      [
        "Conectar marketing y ventas",
        "Acordar cómo se capturan, atienden y revisan las oportunidades entre ambos equipos.",
      ],
    ]),
    process: entries([
      ["Entender", "Conocemos objetivos, clientes, oferta y proceso de atención actual."],
      [
        "Diagnosticar",
        "Revisamos presencia, canales y puntos donde se pierde claridad o seguimiento.",
      ],
      ["Priorizar", "Definimos acciones según utilidad, recursos y capacidad comercial."],
      ["Planificar", "Construimos una hoja de ruta con responsables e indicadores observables."],
      ["Revisar", "Contrastamos lo observado con los objetivos y ajustamos prioridades."],
    ]),
    relatedServices: ["marketing-digital", "publicidad-digital", "analitica"],
    cta: {
      title: "Demos una dirección a tus próximas acciones.",
      description:
        "Cuéntanos qué quieres conseguir y cómo llegan hoy las oportunidades a tu empresa.",
      label: "Conversemos sobre tus objetivos",
    },
    seoTitle: "Estrategia de crecimiento digital para empresas | Fraxler",
  },
  "marketing-digital": {
    headline: "Marketing conectado con objetivos de negocio.",
    description:
      "Diseñamos y ejecutamos acciones digitales orientadas a fortalecer la presencia de una empresa y apoyar la generación de oportunidades comerciales.",
    problemTitle: "Estar presente no es lo mismo que tener una dirección.",
    problem:
      "Una empresa puede publicar con frecuencia y seguir teniendo una propuesta poco clara o canales desconectados. El marketing digital requiere coordinar estrategia, contenido, posicionamiento, campañas y páginas de destino con la manera en que se atienden las consultas.",
    symptoms: [
      "Publicaciones sin un objetivo comercial definido",
      "Canales que comunican mensajes distintos",
      "Acciones que no se miden ni se ajustan",
    ],
    capabilities: [
      "Estrategia digital y planificación de marketing",
      "Presencia digital y posicionamiento",
      "Redes sociales y contenido",
      "Campañas y generación de demanda",
      "Landing pages y recorridos de contacto",
      "Medición y optimización",
    ],
    audience: [
      "Quieres fortalecer la presencia digital de tu empresa.",
      "Necesitas apoyar la generación de nuevas oportunidades.",
      "Publicas contenido, pero falta una estrategia común.",
      "Buscas conectar marketing con el proceso comercial.",
    ],
    useCaseLayout: "grid",
    useCases: entries([
      [
        "Ordenar la presencia digital",
        "Alinear la propuesta de valor y la información de contacto entre sitio, perfiles y piezas.",
      ],
      [
        "Planificar acciones por objetivo",
        "Relacionar contenidos y campañas con una necesidad comercial concreta.",
      ],
      [
        "Preparar un recorrido de consulta",
        "Conectar una publicación o campaña con una landing y un canal de atención definido.",
      ],
      [
        "Revisar y mejorar",
        "Utilizar indicadores para decidir qué acciones mantener, ajustar o dejar de priorizar.",
      ],
    ]),
    process: entries([
      ["Alinear objetivos", "Definimos qué necesita comunicar y conseguir la empresa."],
      ["Planificar canales", "Seleccionamos acciones y mensajes según audiencia y recursos."],
      ["Ejecutar", "Coordinamos contenido, campañas y destinos de contacto acordados."],
      ["Medir y ajustar", "Revisamos señales de interés y su relación con la atención comercial."],
    ]),
    relatedServices: ["contenido-produccion", "publicidad-digital", "generacion-leads"],
    cta: {
      title: "Que tus acciones digitales respondan a una misma dirección.",
      description: "Revisemos cómo se conectan tu presencia, tu oferta y tus canales comerciales.",
      label: "Revisemos tu estrategia digital",
    },
    seoTitle: "Marketing digital para empresas | Fraxler",
  },
  "contenido-produccion": {
    headline: "Contenido que muestra lo mejor de tu negocio.",
    description:
      "Creamos piezas audiovisuales y digitales pensadas para comunicar productos, servicios y experiencias de forma profesional.",
    problemTitle: "Una buena oferta también necesita poder mostrarse.",
    problem:
      "Cuando las imágenes no explican el producto o el contenido no refleja cómo trabaja la empresa, al cliente le cuesta entender su propuesta. Partimos del mensaje y del uso de cada pieza para planificar material que acompañe la comunicación y las campañas.",
    symptoms: [
      "Poca evidencia visual de productos, instalaciones o servicios",
      "Material que no se adapta al formato o canal necesario",
      "Producción de piezas sin una idea o propósito definido",
    ],
    note: {
      title: "FRAXLER STUDIO, una capacidad integrada en Growth.",
      description:
        "La producción de contenido forma parte de la estrategia de comunicación y crecimiento. Trabajamos con grabación propia o material entregado por el cliente; podemos coordinar talentos, presentadores o terceros especializados cuando el proyecto lo requiera, según el alcance acordado.",
    },
    capabilities: [
      "Video comercial y contenido corporativo",
      "Reels y piezas para TikTok",
      "Fotografía y contenido de productos",
      "Contenido gastronómico, automotriz e inmobiliario",
      "Entrevistas y producción de testimonios reales autorizados",
      "Voz en off, edición y subtítulos",
      "Piezas para publicidad",
    ],
    audience: [
      "Tienes buenos productos pero poca evidencia visual.",
      "Necesitas mostrar instalaciones o explicar servicios.",
      "Requieres contenido adaptado a campañas.",
      "Quieres profesionalizar la presencia digital de tu marca.",
    ],
    useCaseLayout: "grid",
    useCases: entries([
      [
        "Mostrar un producto",
        "Planificar imágenes o video que expliquen sus características y contexto de uso.",
      ],
      [
        "Presentar un espacio o experiencia",
        "Preparar contenido de un local, vehículo, propiedad o experiencia gastronómica según el encargo.",
      ],
      [
        "Dar voz a la empresa",
        "Estructurar una entrevista o presentación que explique un servicio con claridad.",
      ],
      [
        "Adaptar material a una campaña",
        "Editar versiones con formatos, duración y subtítulos adecuados para cada canal.",
      ],
    ]),
    process: entries([
      ["Objetivo", "Definimos qué debe comunicar la pieza y dónde se utilizará."],
      ["Concepto", "Acordamos la idea, el enfoque y las referencias de comunicación."],
      [
        "Guion / planificación",
        "Organizamos tomas, mensajes, participantes y recursos necesarios.",
      ],
      ["Grabación", "Producimos o reunimos el material de acuerdo con el alcance del proyecto."],
      ["Edición", "Montamos las piezas y revisamos los ajustes acordados."],
      ["Entrega", "Preparamos los formatos definidos para su publicación o uso en campañas."],
    ]),
    relatedServices: ["marketing-digital", "publicidad-digital"],
    cta: {
      title: "¿Qué necesitas mostrar de tu empresa?",
      description:
        "Conversemos sobre el mensaje, el material disponible y los canales donde lo utilizarás.",
      label: "Hablemos de tu próximo contenido",
    },
    seoTitle: "Producción de contenido para empresas en Puerto Montt | Fraxler",
  },
  "publicidad-digital": {
    headline: "Publicidad orientada a generar oportunidades.",
    description:
      "Diseñamos y gestionamos campañas digitales orientadas a aumentar visibilidad, generar consultas y apoyar objetivos comerciales.",
    problemTitle: "Invertir en alcance requiere algo más que activar un anuncio.",
    problem:
      "Una campaña necesita una oferta comprensible, una audiencia definida y un destino preparado para recibir consultas. Revisamos esas piezas junto al presupuesto y la capacidad de seguimiento antes de decidir cómo orientar la inversión.",
    symptoms: [
      "Campañas sin un objetivo o una audiencia definidos",
      "Anuncios desconectados de la página o canal de contacto",
      "Dificultad para interpretar qué sucede después del clic",
    ],
    capabilities: [
      "Meta Ads: Instagram Ads y Facebook Ads",
      "Definición de objetivos y segmentación",
      "Creatividades y copy publicitario",
      "Landing pages cuando corresponda",
      "Campañas de generación de leads",
      "Remarketing cuando sea técnicamente viable",
      "Análisis y optimización",
    ],
    comparison: [
      {
        title: "Honorarios Fraxler",
        description:
          "Corresponden al trabajo de planificación, configuración, gestión y análisis definido en el alcance del servicio.",
      },
      {
        title: "Presupuesto publicitario",
        description:
          "El presupuesto destinado a plataformas publicitarias corresponde al cliente y es independiente de los honorarios de Fraxler.",
      },
    ],
    note: {
      title: "La campaña es parte del proceso comercial.",
      description:
        "La publicidad puede aumentar oportunidades. El resultado también depende de la oferta, mercado, proceso comercial, presupuesto y capacidad de seguimiento.",
    },
    audience: [
      "Quieres aumentar el alcance de tu oferta.",
      "Necesitas apoyar la generación de consultas.",
      "Buscas promocionar un servicio o producto con un objetivo definido.",
      "Ya generas contenido y quieres amplificarlo.",
    ],
    useCases: entries([
      [
        "Dar visibilidad a un servicio",
        "Preparar mensajes y audiencias para presentar una oferta a personas relevantes.",
      ],
      [
        "Dirigir visitas a una landing",
        "Conectar anuncios y una página de destino con una acción de contacto clara.",
      ],
      [
        "Recibir consultas",
        "Configurar un recorrido de captación y revisar cómo se atiende la información recibida.",
      ],
      [
        "Revisar una campaña activa",
        "Analizar señales disponibles y proponer ajustes de mensaje, audiencia o destino.",
      ],
    ]),
    process: entries([
      ["Definir", "Acordamos objetivo, oferta, audiencia y presupuesto destinado a plataformas."],
      ["Preparar", "Trabajamos anuncios, textos, destino y medición disponible."],
      ["Activar", "Configuramos la campaña según el alcance y accesos acordados."],
      [
        "Analizar y ajustar",
        "Revisamos los datos observables y la calidad del seguimiento comercial.",
      ],
    ]),
    relatedServices: ["contenido-produccion", "generacion-leads", "analitica"],
    cta: {
      title: "Antes de lanzar, definamos qué quieres conseguir.",
      description: "Revisemos tu oferta, la audiencia y cómo se atenderán las consultas.",
      label: "Conversemos sobre tu próxima campaña",
    },
    seoTitle: "Publicidad digital y Meta Ads | Fraxler",
  },
  "generacion-leads": {
    headline: "Convierte atención en oportunidades comerciales.",
    description:
      "Diseñamos procesos digitales para transformar tráfico, contenido y publicidad en consultas que puedan ser registradas y gestionadas.",
    problemTitle: "La atención pierde valor si las consultas quedan dispersas.",
    problem:
      "Los mensajes pueden llegar desde distintas campañas, formularios y canales sin quedar registrados de forma consistente. Diseñamos un recorrido que facilite contactar, identificar la fuente y entregar la oportunidad al equipo que debe atenderla.",
    symptoms: [
      "Consultas repartidas entre mensajes y planillas",
      "Falta de registro de origen o responsable",
      "Poca visibilidad sobre qué ocurrió con cada oportunidad",
    ],
    note: {
      title: "Un lead no es necesariamente una venta.",
      description:
        "Es una oportunidad que debe capturarse, registrarse, clasificarse y seguirse. El proceso comercial y la respuesta del cliente determinan qué ocurre después.",
    },
    capabilities: [
      "Landing pages, formularios y CTA",
      "WhatsApp como canal de contacto",
      "Campañas de leads y captura de datos",
      "CRM y organización de consultas",
      "Automatización básica cuando corresponda",
      "Seguimiento y medición de fuentes",
    ],
    audience: [
      "Recibes consultas, pero cuesta organizarlas.",
      "Buscas generar nuevas oportunidades con un recorrido definido.",
      "Dependes demasiado de mensajes dispersos.",
      "Tu equipo comercial necesita mayor trazabilidad.",
    ],
    useCases: [
      {
        title: "Un recorrido de captación",
        description:
          "Un proceso posible para conectar interés y atención comercial, sin asumir que cada consulta terminará en una venta.",
        steps: [
          "Contenido / Publicidad",
          "Landing / Formulario / WhatsApp",
          "Lead",
          "Registro",
          "Seguimiento",
          "Resultado",
        ],
      },
      {
        title: "Registrar solicitudes de cotización",
        description:
          "Recoger los datos necesarios y asignar un responsable para revisar la necesidad.",
      },
      {
        title: "Identificar el origen",
        description:
          "Conservar la fuente de las consultas cuando los canales y la medición lo permitan.",
      },
      {
        title: "Ordenar estados comerciales",
        description:
          "Distinguir consultas nuevas, contactadas y en seguimiento con criterios acordados.",
      },
    ],
    process: entries([
      [
        "Entender la oportunidad",
        "Definimos qué consulta es relevante y qué información necesita el equipo.",
      ],
      ["Diseñar el recorrido", "Conectamos oferta, CTA y canal de captura con un destino claro."],
      ["Preparar el registro", "Acordamos campos, responsables y herramientas de gestión."],
      [
        "Revisar el seguimiento",
        "Observamos fuentes y estados para identificar ajustes en el proceso.",
      ],
    ]),
    relatedServices: ["publicidad-digital", "automatizacion-comercial", "analitica"],
    cta: {
      title: "¿Qué ocurre después de que alguien contacta a tu empresa?",
      description: "Revisemos el camino desde el interés inicial hasta el seguimiento comercial.",
      label: "Revisemos cómo llegan tus oportunidades",
    },
    seoTitle: "Generación de leads para empresas | Fraxler",
  },
  "automatizacion-comercial": {
    headline: "Que una oportunidad no se pierda por falta de seguimiento.",
    description:
      "Conectamos herramientas y automatizaciones para ayudar a ordenar el proceso desde que llega una consulta hasta que el equipo comercial realiza seguimiento.",
    problemTitle: "El seguimiento no debería depender solo de la memoria.",
    problem:
      "Copiar datos, avisar a otra persona y recordar cuándo volver a contactar son tareas que pueden quedar pendientes. Revisamos cómo circula cada consulta para definir registros, responsables y recordatorios que apoyen el trabajo del equipo.",
    symptoms: [
      "Consultas que quedan sin asignación",
      "Información copiada manualmente entre herramientas",
      "Seguimiento sin recordatorios ni estados compartidos",
    ],
    capabilities: [
      "Formularios y CRM",
      "Workflows, clasificación y asignación",
      "Notificaciones y recordatorios",
      "Seguimiento y estados comerciales",
      "Integraciones y automatización de correos",
      "WhatsApp cuando las integraciones disponibles lo permitan",
      "IA aplicada cuando tenga sentido",
    ],
    note: {
      title: "Cada integración se evalúa antes de implementarse.",
      description:
        "Podemos integrar herramientas y canales cuando las plataformas y condiciones técnicas lo permiten. Revisamos accesos, permisos, funciones disponibles y costos asociados antes de definir el flujo; automatizar no reemplaza la atención comercial.",
    },
    audience: [
      "Hay consultas que pierden seguimiento.",
      "El seguimiento depende de tareas manuales frecuentes.",
      "El equipo copia información entre distintas herramientas.",
      "Quieres ordenar las etapas y responsables de tu pipeline comercial.",
    ],
    useCases: [
      {
        title: "Del contacto al estado comercial",
        description:
          "Ejemplo de aplicación que distribuye responsabilidades y hace visible el estado de una consulta.",
        steps: [
          "Consulta",
          "Registro",
          "Clasificación",
          "Asignación",
          "Notificación",
          "Seguimiento",
          "Estado comercial",
        ],
      },
      {
        title: "Del formulario a la tarea",
        description:
          "Un proceso posible sujeto a las funciones y permisos disponibles en las herramientas elegidas.",
        steps: ["Formulario web", "CRM", "Email", "Tarea comercial", "Seguimiento"],
      },
      {
        title: "Recordar un próximo contacto",
        description:
          "Preparar avisos de tareas pendientes según criterios y plazos definidos por el equipo.",
      },
      {
        title: "Revisar consultas sin responsable",
        description: "Detectar registros incompletos y derivarlos para su revisión humana.",
      },
    ],
    process: entries([
      ["Mapear", "Identificamos entradas, responsables y pasos del proceso comercial."],
      ["Evaluar", "Comprobamos posibilidades técnicas de las herramientas y canales actuales."],
      ["Conectar", "Configuramos un flujo acotado y probamos registros, avisos y excepciones."],
      ["Acompañar", "Revisamos el funcionamiento con el equipo y ajustamos reglas acordadas."],
    ]),
    relatedServices: ["generacion-leads", "ia-automatizacion", "software-digitalizacion"],
    cta: {
      title: "Demos continuidad a las consultas que recibe tu equipo.",
      description: "Cuéntanos cómo registran, asignan y siguen hoy cada oportunidad.",
      label: "Conversemos sobre tu proceso comercial",
    },
    seoTitle: "Automatización comercial y CRM | Fraxler",
  },
  analitica: {
    headline: "Medir para entender qué está funcionando.",
    description:
      "Organizamos indicadores de marketing y proceso comercial para ayudar a tomar decisiones con mayor contexto.",
    problemTitle: "Los datos de cada canal no cuentan por sí solos toda la historia.",
    problem:
      "Alcance, tráfico y consultas pueden aparecer en reportes separados sin mostrar cómo se relacionan. Definimos qué conviene medir, qué fuentes están disponibles y qué límites tiene la información para evitar conclusiones sin contexto.",
    symptoms: [
      "Reportes manuales que consumen tiempo",
      "Consultas de varios canales sin una referencia común",
      "Dificultad para relacionar inversión y resultados observables",
    ],
    capabilities: [
      "Analítica de campañas y tráfico",
      "Leads, fuentes y conversiones",
      "Seguimiento del proceso comercial",
      "Dashboards y reportes",
      "Definición de KPIs",
      "Integración con Data & BI cuando corresponda",
    ],
    comparison: [
      {
        title: "Growth Analytics",
        description:
          "Se enfoca en marketing, campañas, tráfico, leads, conversión y seguimiento comercial.",
      },
      {
        title: "Data & Business Intelligence",
        description:
          "Puede integrar información más amplia de operación, ventas, finanzas, producción y otros procesos empresariales.",
      },
    ],
    audience: [
      "Haces marketing, pero no tienes claridad sobre qué funciona.",
      "Recibes consultas desde varios canales.",
      "Tu equipo prepara reportes manualmente.",
      "Quieres conectar inversión y resultados observables.",
    ],
    useCaseLayout: "grid",
    useCases: entries([
      [
        "Revisar campañas con contexto",
        "Relacionar actividad e inversión con señales de interés disponibles, sin atribuir ventas sin evidencia.",
      ],
      [
        "Comparar fuentes de consultas",
        "Ordenar el origen de los contactos cuando existe información suficiente para identificarlo.",
      ],
      [
        "Observar el recorrido comercial",
        "Revisar estados y seguimiento para comprender dónde se detienen las oportunidades.",
      ],
      [
        "Preparar un reporte compartido",
        "Definir indicadores, frecuencia y criterios que permitan al equipo interpretar la misma información.",
      ],
    ]),
    process: entries([
      [
        "Definir preguntas",
        "Acordamos qué decisiones necesitan apoyo y qué indicadores tienen sentido.",
      ],
      ["Revisar fuentes", "Identificamos datos disponibles, permisos y límites de medición."],
      [
        "Organizar y visualizar",
        "Preparamos reportes que relacionan los indicadores con su contexto.",
      ],
      [
        "Interpretar y ajustar",
        "Revisamos tendencias y posibles acciones sin confundir observación con causalidad.",
      ],
    ]),
    relatedServices: ["publicidad-digital", "generacion-leads", "data-business-intelligence"],
    cta: {
      title: "Decidamos qué vale la pena medir.",
      description: "Cuéntanos qué acciones realizas y qué necesitas entender de sus resultados.",
      label: "Hablemos de tus indicadores",
    },
    seoTitle: "Analítica de marketing y leads | Fraxler",
  },
};
