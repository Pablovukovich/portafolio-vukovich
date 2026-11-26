export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectDetails = {
  frontend: string[];
  backend: string[];
  objective: string;
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  image: string;
  /** Live demo of the project, if there is one (external URL). */
  projectUrl?: string;
  /** Source code repository, if it is public (external URL). */
  repoUrl?: string;
  /** Your role in the project (e.g. "Diseño y desarrollo"). Shown on cards. */
  role?: string;
  /** Year the project was made or started. Shown on cards. */
  year?: number;
  technologies: string[];
  featured?: boolean;
  /** Not part of the Knews ecosystem: shown in its own block. */
  standalone?: boolean;
  /** Short status line shown on cards (e.g. "En diseño"). */
  status?: string;
  /** Label above the title of a standalone card (e.g. "Concepto · I+D"). */
  kind?: string;
  /** Title of one entry of `features` to call out on the card. */
  highlightFeature?: string;
  /** CSS object-position for the main image (useful for portraits). */
  imagePosition?: string;
  gallery?: { src: string; alt: string }[];
  features: ProjectFeature[];
  details: ProjectDetails;
};

// TODO(contenido): completar role, year, repoUrl y projectUrl de cada proyecto.
// Son opcionales: la interfaz solo muestra los que existan.
export const projects: Project[] = [
  {
    slug: "panel-knews",
    title: "PANEL KNEWS",
    description:
      "Panel de administración para centralizar la gestión de todas las aplicaciones de Knews, con accesos, métricas y control operativo desde un mismo lugar.",
    image: "/ecosistema.png",
    technologies: ["Next.js", "TypeScript", "Dashboard", "APIs"],
    featured: true,
    features: [
      {
        title: "Administración centralizada",
        description:
          "Reúne las aplicaciones de Knews en un único panel para acceder, revisar y gestionar cada producto sin cambiar de entorno.",
      },
      {
        title: "Vista del ecosistema",
        description:
          "Muestra el estado general de las plataformas, accesos principales y datos clave para entender rápidamente qué ocurre en cada app.",
      },
      {
        title: "Gestión de contenidos",
        description:
          "Permite administrar publicaciones, recursos y configuraciones asociadas a las aplicaciones conectadas.",
      },
      {
        title: "Control operativo",
        description:
          "Está pensado para facilitar tareas internas, seguimiento de actividad y organización del trabajo diario dentro del ecosistema Knews.",
      },
    ],
    details: {
      frontend: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      backend: ["API routes", "Servicios internos", "Gestión de datos"],
      objective:
        "Construir un panel administrativo que funcione como centro de control para todas las aplicaciones de Knews, ordenando accesos, datos y tareas operativas en una experiencia clara y eficiente.",
    },
  },
  {
    slug: "blog-knews",
    title: "BLOG KNEWS",
    description:
      "Blog de noticias orientado a novedades de música y cultura pop, con contenido organizado, lectura clara y acceso rápido a publicaciones destacadas.",
    image: "/blog-mock.jpg",
    technologies: ["Next.js", "Tailwind", "shadcn/ui", "Postgres"],
    features: [
      {
        title: "Secciones de noticias",
        description:
          "La app organiza el contenido por categorías para separar lanzamientos, giras, entrevistas, colaboraciones y novedades relevantes.",
      },
      {
        title: "Comentarios e interacción",
        description:
          "Cada artículo está pensado para recibir comentarios y generar conversación alrededor de las publicaciones.",
      },
      {
        title: "Búsqueda y filtrado",
        description:
          "Incluye una experiencia de búsqueda para encontrar noticias por tema, categoría o contenido destacado.",
      },
      {
        title: "Artículos multimedia",
        description:
          "Las publicaciones combinan texto, imágenes y recursos visuales para reforzar la lectura y hacer el contenido más atractivo.",
      },
    ],
    details: {
      frontend: ["Next.js", "React", "Tailwind CSS", "shadcn/ui"],
      backend: ["Postgres", "API routes", "Modelo relacional de datos"],
      objective:
        "Construir una plataforma editorial ordenada y visualmente atractiva, capaz de mostrar noticias, agrupar contenido por intereses y practicar un flujo full stack de publicación, búsqueda e interacción.",
    },
  },
  {
    slug: "k-play",
    title: "K-PLAY",
    description:
      "Plataforma de streaming con catálogo de películas, detalle de títulos, favoritos y recomendaciones personalizadas.",
    image: "/k-play.jpg",
    technologies: ["React", "TypeScript", "Node.js", "MongoDB"],
    features: [
      {
        title: "Catálogo de contenido",
        description:
          "Presenta películas y series en una grilla navegable, con información visual para reconocer rápido cada título.",
      },
      {
        title: "Detalle de cada título",
        description:
          "Cada contenido puede tener una vista propia con sinopsis, datos principales, género y acciones de usuario.",
      },
      {
        title: "Favoritos",
        description:
          "Permite guardar títulos para construir una lista personal y volver a ellos sin tener que buscarlos otra vez.",
      },
      {
        title: "Recomendaciones",
        description:
          "La experiencia contempla sugerencias relacionadas para mantener la navegación fluida dentro del catálogo.",
      },
    ],
    details: {
      frontend: ["React", "TypeScript", "Tailwind CSS"],
      backend: ["Node.js", "Express", "MongoDB"],
      objective:
        "Desarrollar una experiencia tipo streaming que combine exploración de catálogo, gestión de preferencias y arquitectura full stack escalable para manejar usuarios, títulos y listas personalizadas.",
    },
  },
  {
    slug: "pinkterest",
    title: "PINKTEREST",
    description:
      "Red social de imágenes con feed personalizado, tableros, búsqueda por temas y seguimiento entre usuarios.",
    image: "/pinkterest-mock.jpg",
    technologies: ["Next.js", "Stripe", "Tailwind", "Prisma"],
    features: [
      {
        title: "Feed visual",
        description:
          "La pantalla principal prioriza imágenes y publicaciones guardables, pensadas para descubrir contenido de manera rápida.",
      },
      {
        title: "Tableros y colecciones",
        description:
          "Los usuarios pueden organizar imágenes por intereses, proyectos o referencias personales.",
      },
      {
        title: "Búsqueda temática",
        description:
          "La app está pensada para encontrar publicaciones por palabras clave, etiquetas o estilos visuales.",
      },
      {
        title: "Perfiles y seguimiento",
        description:
          "Incluye una estructura social donde cada usuario puede seguir perfiles y construir una experiencia personalizada.",
      },
    ],
    details: {
      frontend: ["Next.js", "React", "Tailwind CSS"],
      backend: ["Prisma", "Base de datos relacional", "Stripe"],
      objective:
        "Crear una red visual donde la inspiración pueda descubrirse, guardarse y organizarse, integrando autenticación, colecciones y una base preparada para funciones sociales y monetización.",
    },
  },
  {
    slug: "k-music",
    title: "K-MUSIC",
    description:
      "Plataforma musical con catálogo de canciones, detalle de artistas, playlists y recomendaciones personalizadas.",
    image: "/k-music.jpg",
    technologies: ["Next.js", "Motion", "Lucide", "Tailwind"],
    features: [
      {
        title: "Catálogo musical",
        description:
          "Agrupa canciones, artistas y lanzamientos para que la navegación sea directa y centrada en el contenido.",
      },
      {
        title: "Detalle de artistas",
        description:
          "Cada artista puede tener una vista con información, canciones asociadas y contenido destacado.",
      },
      {
        title: "Playlists",
        description:
          "La estructura permite crear listas temáticas y destacar selecciones musicales según el estado o preferencia del usuario.",
      },
      {
        title: "Interfaz animada",
        description:
          "Usa transiciones y microinteracciones para reforzar una experiencia de escucha moderna y dinámica.",
      },
    ],
    details: {
      frontend: ["Next.js", "React", "Tailwind CSS", "Motion", "Lucide"],
      backend: ["API routes", "Estructura de datos musical", "Servicios de catálogo"],
      objective:
        "Diseñar una plataforma musical atractiva que permita explorar canciones, artistas y playlists, practicando interfaces interactivas y una arquitectura preparada para contenido dinámico.",
    },
  },
  {
    slug: "kira",
    title: "KIRA",
    description:
      "Asistente inteligente para el hogar con interfaz de apariencia humana y voz natural: conversa con continuidad, recuerda lo importante y aprende las rutinas de cada persona.",
    image: "/kira-frontal.webp",
    imagePosition: "50% 20%",
    standalone: true,
    status: "En etapa de diseño",
    kind: "Concepto · I+D",
    highlightFeature: "Memoria individual y compartida",
    technologies: ["Python", "FastAPI", "PostgreSQL", "pgvector"],
    gallery: [
      { src: "/kira-frontal.webp", alt: "Kira, vista frontal" },
      { src: "/kira-perfil.webp", alt: "Kira, vista de perfil" },
    ],
    features: [
      {
        title: "Conversación por voz",
        description:
          "Reconoce el habla y responde con una voz natural y consistente, con turnos de conversación fluidos y respuestas expresivas.",
      },
      {
        title: "Memoria individual y compartida",
        description:
          "Combina una memoria global del hogar (eventos, espacios, rutinas compartidas) con una memoria privada por persona, sin mezclar información entre integrantes.",
      },
      {
        title: "Aprendizaje gradual",
        description:
          "Detecta patrones y adapta sus sugerencias con el tiempo, sin guardar una inferencia como si fuera un hecho confirmado.",
      },
      {
        title: "Privacidad y control",
        description:
          "Cada persona puede consultar, corregir y eliminar sus recuerdos, con límites claros sobre qué se comparte y qué es privado.",
      },
    ],
    details: {
      frontend: ["Avatar en pantalla", "Aplicación web", "Interfaz de voz (STT + TTS)"],
      backend: ["Python + FastAPI", "PostgreSQL + pgvector", "Obsidian (Markdown)", "Redis (opcional)"],
      objective:
        "Diseñar un agente de IA para el hogar con identidad propia, que acompañe la vida cotidiana y recuerde con criterio. La memoria combina notas Markdown en Obsidian (perfiles, experiencias, relaciones), datos estructurados en PostgreSQL, búsqueda semántica con pgvector y contexto de sesión temporal. El proyecto está en etapa conceptual: las tecnologías indicadas son candidatas y se evaluarán más adelante, empezando con un modelo de IA existente en lugar de entrenar uno propio.",
    },
  },
];

export function getProjectBySlug(slug: string) {
  return projects.find((project) => project.slug === slug);
}

/** Position of the project in `projects`, as "01", "02", … */
export function getProjectNumber(project: Project) {
  return String(projects.indexOf(project) + 1).padStart(2, "0");
}

/** The label shown above a project's title (cards and case study). */
export function getProjectLabel(project: Project) {
  if (project.featured) return "Hub del ecosistema";
  if (project.standalone) return project.kind ?? "Proyecto";
  return "App Knews";
}

/** Previous and next project in `projects` order, wrapping around. */
export function getAdjacentProjects(project: Project) {
  const index = projects.indexOf(project);
  return {
    previous: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
