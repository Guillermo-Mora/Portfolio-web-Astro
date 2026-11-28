export type Locale = "en" | "es";

export type ProjectSlug =
  | "tennis-umpire"
  | "karate-sharp"
  | "term-tetris"
  | "death-road-protocol";

export type ProjectFrame = "phone" | "game" | "terminal" | "terminal-contained";

export interface NavItem {
  id: string;
  label: string;
}

export interface ProjectLink {
  label: string;
  url: string;
  category: "github" | "play" | "project";
}

export interface ProjectContent {
  slug: ProjectSlug;
  title: string;
  type: string;
  description: string;
  stack: string[];
  frame: ProjectFrame;
  accent: string;
  inDevelopment: boolean;
  featured: boolean;
  imageAlt: string;
  caption: string;
  figure: string;
  links: ProjectLink[];
}

export interface CoreTech {
  name: string;
  icon: string;
}

export interface StackGroup {
  label: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  location: string;
  summary: string;
  date: string;
  note?: string;
}

export interface EducationEntry {
  title: string;
  place: string;
  location: string;
  date: string;
  grade: string;
}

export interface ContactLink {
  id: "github" | "linkedin";
  label: string;
  value: string;
  url: string;
  category: "github" | "linkedin";
}

export interface CvContent {
  label: string;
  href: string;
  description: string;
}

export interface HeroContent {
  name: string;
  role: string;
  location: string;
  availability: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  systemLabel: string;
  systemCaption: string;
  roleLabel: string;
  locationLabel: string;
  timeLabel: string;
  statusLabel: string;
  statusValue: string;
  coreLabel: string;
  nowBuildingLabel: string;
  nowBuildingProject: string;
}

export interface PortfolioContent {
  locale: Locale;
  htmlLang: string;
  metadata: {
    title: string;
    description: string;
    ogLocale: string;
    ogLocaleAlternate: string;
    ogImageAlt: string;
  };
  navigation: NavItem[];
  skipLink: string;
  hero: HeroContent;
  work: {
    id: string;
    label: string;
    title: string;
    description: string;
    inDevelopment: string;
    featuredLabel: string;
    figureLabel: string;
    projects: ProjectContent[];
  };
  stack: {
    id: string;
    label: string;
    title: string;
    description: string;
    coreLabel: string;
    core: CoreTech[];
    groupsLabel: string;
    groups: StackGroup[];
  };
  experience: {
    id: string;
    label: string;
    title: string;
    description: string;
    entries: ExperienceEntry[];
  };
  about: {
    id: string;
    label: string;
    title: string;
    description: string;
    bio: string[];
    portraitAlt: string;
    portraitCaption: string;
    languagesLabel: string;
    languages: string[];
    educationLabel: string;
    educationId: string;
    education: EducationEntry[];
  };
  contact: {
    id: string;
    label: string;
    title: string;
    description: string;
    email: string;
    emailLabel: string;
    emailCopyLabel: string;
    emailCopiedLabel: string;
    emailCopyErrorLabel: string;
    linksLabel: string;
    links: ContactLink[];
    cv: CvContent;
  };
  footer: {
    timeLabel: string;
    backToTop: string;
    credits: string;
    builtWith: string;
    languageLabel: string;
  };
  a11y: {
    externalLink: string;
    languageToggle: string;
    currentLanguage: string;
    mainNavigation: string;
    mobileNavigation: string;
    cvDownloadLabel: string;
    copyEmailLabel: string;
    emailCopiedStatus: string;
    copyFailedStatus: string;
    projectLinks: string;
    projectStack: string;
    portraitFigure: string;
    educationHeading: string;
    experienceHeading: string;
  };
}

const sharedCore: CoreTech[] = [
  { name: "Android", icon: "simple-icons:android" },
  { name: "Kotlin", icon: "simple-icons:kotlin" },
  { name: "Jetpack Compose", icon: "simple-icons:jetpackcompose" },
  { name: "Ktor", icon: "simple-icons:ktor" },
  { name: "Room", icon: "solar:database-linear" },
  { name: "PostgreSQL", icon: "simple-icons:postgresql" },
];

export const en: PortfolioContent = {
  locale: "en",
  htmlLang: "en",
  metadata: {
    title:
      "Guillermo Mora Mortes — Android Developer in Valencia | Available immediately",
    description:
      "Guillermo Mora Mortes is an Android developer in Valencia, available immediately for junior roles and internships. Native Android apps built with Kotlin, Jetpack Compose and Room.",
    ogLocale: "en_US",
    ogLocaleAlternate: "es_ES",
    ogImageAlt: "Guillermo Mora Mortes, Android developer in Valencia",
  },
  navigation: [
    { id: "work", label: "Work" },
    { id: "stack", label: "Stack" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
  skipLink: "Skip to content",
  hero: {
    name: "Guillermo Mora Mortes",
    role: "Android Developer",
    location: "Valencia, ES",
    availability: "Available immediately for junior roles and internships",
    intro:
      "I build native Android apps with Kotlin and Jetpack Compose, focused on useful software people actually use.",
    primaryCta: "View selected work",
    secondaryCta: "Download CV",
    systemLabel: "GM.OS",
    systemCaption: "Personal build system",
    roleLabel: "Role",
    locationLabel: "Location",
    timeLabel: "Valencia time",
    statusLabel: "Status",
    statusValue: "Available",
    coreLabel: "Core stack",
    nowBuildingLabel: "Now building",
    nowBuildingProject: "Tennis Umpire",
  },
  work: {
    id: "work",
    label: "Selected work",
    title: "Proof over promises.",
    description:
      "Four projects that show how I build: native Android, games and terminal tools.",
    inDevelopment: "In development",
    featuredLabel: "Featured",
    figureLabel: "Project",
    projects: [
      {
        slug: "tennis-umpire",
        title: "Tennis Umpire",
        type: "Android app",
        description:
          "Native Android app for live tennis scoring and match management, with player and results tracking.",
        stack: ["Kotlin", "Jetpack Compose", "Room", "Android"],
        frame: "phone",
        accent: "var(--color-android)",
        inDevelopment: true,
        featured: true,
        imageAlt: "Tennis Umpire app shown on three Android phones",
        caption:
          "Live scoring and match management, built natively for Android.",
        figure: "01",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/TennisUmpire",
            category: "github",
          },
        ],
      },
      {
        slug: "karate-sharp",
        title: "Karate Sharp",
        type: "Game",
        description:
          "Action-platformer where you control a karate fighter on a mission to rescue the city's heroes.",
        stack: ["Unity", "C#"],
        frame: "game",
        accent: "var(--color-karate)",
        inDevelopment: false,
        featured: false,
        imageAlt: "Karate Sharp key art",
        caption: "A Unity action-platformer built in C#.",
        figure: "02",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/Karate-Sharp",
            category: "github",
          },
          {
            label: "Play",
            url: "https://play.unity.com/en/games/007d244b-08bd-49e4-8a24-b8cbff35e84f/web-karatesharp",
            category: "play",
          },
        ],
      },
      {
        slug: "term-tetris",
        title: "TermTetris",
        type: "Terminal game",
        description:
          "A recreation of the classic Tetris, built in Java with the Lanterna library to render the game entirely in the terminal.",
        stack: ["Java"],
        frame: "terminal",
        accent: "var(--color-term)",
        inDevelopment: false,
        featured: false,
        imageAlt: "TermTetris running in a terminal window",
        caption:
          "Classic Tetris rendered entirely in the terminal with Lanterna.",
        figure: "03",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/TermTetris",
            category: "github",
          },
        ],
      },
      {
        slug: "death-road-protocol",
        title: "Death Road Protocol",
        type: "Terminal game",
        description:
          "Endless arcade racer built in pure Bash without libraries. Dodge traffic, grab power-ups, and survive the escalating speed.",
        stack: ["Bash"],
        frame: "terminal-contained",
        accent: "var(--color-deathroad)",
        inDevelopment: false,
        featured: false,
        imageAlt: "Death Road Protocol running in a terminal",
        caption: "An endless Bash racer with no libraries.",
        figure: "04",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/DeathRoadProtocol",
            category: "github",
          },
        ],
      },
    ],
  },
  stack: {
    id: "stack",
    label: "Stack",
    title: "Tools I reach for.",
    description:
      "A practical toolkit built through internships, coursework and personal projects.",
    coreLabel: "Core",
    core: sharedCore,
    groupsLabel: "Also worked with",
    groups: [
      {
        label: "Android",
        items: ["Jetpack Compose", "Kotlin Multiplatform", "Room", "Material 3"],
      },
      {
        label: "Backend & data",
        items: [
          "Ktor",
          "Exposed",
          "Spring Boot",
          "PostgreSQL",
          "MySQL",
          "SQL Server",
        ],
      },
      {
        label: "Languages",
        items: ["Kotlin", "Java", "SQL", "Bash", "HTML/CSS"],
      },
      {
        label: "Tools",
        items: [
          "Linux",
          "Terminal",
          "Git/GitHub",
          "Postman",
          "Docker",
          "Gradle",
          "Testcontainers",
        ],
      },
      {
        label: "AI-assisted workflow",
        items: ["SDD", "Claude", "DeepSeek"],
      },
    ],
  },
  experience: {
    id: "experience",
    label: "Experience",
    title: "Where I have worked.",
    description:
      "Three internships across Android, full-stack development and technical support.",
    entries: [
      {
        role: "Full-Stack Development [Internship]",
        company: "UPV",
        location: "Valencia, Spain",
        summary:
          "Designed and built a full-stack application from scratch to manage teacher absences and on-call shifts.",
        date: "April – June 2026",
      },
      {
        role: "Software Development & Business Intelligence [Internship]",
        company: "Ahora Software",
        location: "Valencia, Spain",
        summary:
          "Worked with BI tools, databases and frontend, and built low-code applications.",
        date: "May 2025 · 1 month",
        note: "One-month intensive internship",
      },
      {
        role: "Web Development & Technical Support [Internship]",
        company: "Doctor Phone",
        location: "Valencia, Spain",
        summary:
          "Built the shop's website and provided technical support: customer service, device repair and equipment maintenance.",
        date: "April – June 2024",
      },
    ],
  },
  about: {
    id: "about",
    label: "About",
    title: "Android native, curious by default.",
    description:
      "The person behind the projects, the languages I speak and the studies behind the work.",
    bio: [
      "I'm Guillermo Mora Mortes, an Android developer based in Valencia. I build native Android apps with Kotlin and Jetpack Compose, focusing on useful software that people actually use.",
      "Creative by nature and a Linux and self-hosting enthusiast, I like to understand how things work before making them my own.",
    ],
    portraitAlt: "Portrait of Guillermo Mora Mortes",
    portraitCaption: "Guillermo Mora Mortes, Valencia",
    languagesLabel: "Spoken languages",
    languages: ["Spanish — native", "Catalan — native", "English — advanced"],
    educationLabel: "Education",
    educationId: "education",
    education: [
      {
        title:
          "Higher Technician in Multi-platform Applications Development (DAM)",
        place: "IES Serpis",
        location: "Valencia, Spain",
        date: "2024 – 2026",
        grade: "8.94/10 · Distinction",
      },
      {
        title: "Technician in Microcomputer Systems and Networks (SMR)",
        place: "IES Serpis",
        location: "Valencia, Spain",
        date: "2022 – 2024",
        grade: "8.92/10",
      },
      {
        title: "Compulsory Secondary Education",
        place: "IES La Patacona",
        location: "Valencia, Spain",
        date: "2017 – 2021",
        grade: "8.2/10",
      },
    ],
  },
  contact: {
    id: "contact",
    label: "Contact",
    title: "Let's build something useful.",
    description:
      "Open to junior Android roles and internships in Valencia or remote.",
    email: "guillermomora@tutamail.com",
    emailLabel: "Email",
    emailCopyLabel: "Copy email",
    emailCopiedLabel: "Email copied",
    emailCopyErrorLabel: "Could not copy. Select the address instead.",
    linksLabel: "Profiles",
    links: [
      {
        id: "github",
        label: "GitHub",
        value: "github.com/Guillermo-Mora",
        url: "https://github.com/Guillermo-Mora",
        category: "github",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/guillermo-mora-mortes",
        url: "https://www.linkedin.com/in/guillermo-mora-mortes-b071a034a/",
        category: "linkedin",
      },
    ],
    cv: {
      label: "Download CV",
      href: "/cv/CV_GuillermoMoraMortes_en.pdf",
      description: "PDF · English",
    },
  },
  footer: {
    timeLabel: "Valencia time",
    backToTop: "Back to top",
    credits: "© 2026 Guillermo Mora Mortes",
    builtWith: "Built with Astro",
    languageLabel: "Language",
  },
  a11y: {
    externalLink: "opens in a new tab",
    languageToggle: "Switch language",
    currentLanguage: "Current language",
    mainNavigation: "Main navigation",
    mobileNavigation: "Section navigation",
    cvDownloadLabel: "Download CV (PDF)",
    copyEmailLabel: "Copy email address",
    emailCopiedStatus: "Email copied to clipboard",
    copyFailedStatus: "Could not copy the email address",
    projectLinks: "Project links",
    projectStack: "Project technology stack",
    portraitFigure: "Portrait",
    educationHeading: "Education",
    experienceHeading: "Experience",
  },
};

export const es: PortfolioContent = {
  locale: "es",
  htmlLang: "es",
  metadata: {
    title:
      "Guillermo Mora Mortes — Desarrollador Android en Valencia | Disponible inmediatamente",
    description:
      "Guillermo Mora Mortes es desarrollador Android en Valencia y está disponible inmediatamente para puestos junior y prácticas. Aplicaciones Android nativas con Kotlin, Jetpack Compose y Room.",
    ogLocale: "es_ES",
    ogLocaleAlternate: "en_US",
    ogImageAlt: "Guillermo Mora Mortes, desarrollador Android en Valencia",
  },
  navigation: [
    { id: "work", label: "Trabajo" },
    { id: "stack", label: "Stack" },
    { id: "about", label: "Sobre mí" },
    { id: "contact", label: "Contacto" },
  ],
  skipLink: "Saltar al contenido",
  hero: {
    name: "Guillermo Mora Mortes",
    role: "Desarrollador Android",
    location: "Valencia, ES",
    availability: "Disponible inmediatamente para puestos junior y prácticas",
    intro:
      "Creo aplicaciones Android nativas con Kotlin y Jetpack Compose, centrado en software útil que la gente realmente use.",
    primaryCta: "Ver trabajo seleccionado",
    secondaryCta: "Descargar CV",
    systemLabel: "GM.OS",
    systemCaption: "Sistema de trabajo personal",
    roleLabel: "Rol",
    locationLabel: "Ubicación",
    timeLabel: "Hora en Valencia",
    statusLabel: "Estado",
    statusValue: "Disponible",
    coreLabel: "Stack principal",
    nowBuildingLabel: "Ahora construyendo",
    nowBuildingProject: "Tennis Umpire",
  },
  work: {
    id: "work",
    label: "Trabajo seleccionado",
    title: "Hechos, no promesas.",
    description:
      "Cuatro proyectos que muestran cómo construyo: Android nativo, juegos y herramientas de terminal.",
    inDevelopment: "En desarrollo",
    featuredLabel: "Destacado",
    figureLabel: "Proyecto",
    projects: [
      {
        slug: "tennis-umpire",
        title: "Tennis Umpire",
        type: "Aplicación Android",
        description:
          "Aplicación Android nativa para llevar marcadores de tenis en vivo, gestión de partidos, seguimiento de jugadores y resultados.",
        stack: ["Kotlin", "Jetpack Compose", "Room", "Android"],
        frame: "phone",
        accent: "var(--color-android)",
        inDevelopment: true,
        featured: true,
        imageAlt: "Aplicación Tennis Umpire mostrada en tres teléfonos Android",
        caption:
          "Marcador en vivo y gestión de partidos, desarrollado de forma nativa para Android.",
        figure: "01",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/TennisUmpire",
            category: "github",
          },
        ],
      },
      {
        slug: "karate-sharp",
        title: "Karate Sharp",
        type: "Juego",
        description:
          "Juego de acción y plataformas en el que controlas a un luchador de kárate en una misión para rescatar a los héroes de la ciudad.",
        stack: ["Unity", "C#"],
        frame: "game",
        accent: "var(--color-karate)",
        inDevelopment: false,
        featured: false,
        imageAlt: "Ilustración de Karate Sharp",
        caption: "Un juego de acción y plataformas hecho con Unity y C#.",
        figure: "02",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/Karate-Sharp",
            category: "github",
          },
          {
            label: "Jugar",
            url: "https://play.unity.com/en/games/007d244b-08bd-49e4-8a24-b8cbff35e84f/web-karatesharp",
            category: "play",
          },
        ],
      },
      {
        slug: "term-tetris",
        title: "TermTetris",
        type: "Juego de terminal",
        description:
          "Recreación del clásico Tetris, creada en Java usando la librería Lanterna para renderizar el juego completamente en la terminal.",
        stack: ["Java"],
        frame: "terminal",
        accent: "var(--color-term)",
        inDevelopment: false,
        featured: false,
        imageAlt: "TermTetris ejecutándose en una ventana de terminal",
        caption:
          "El Tetris clásico renderizado por completo en la terminal con Lanterna.",
        figure: "03",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/TermTetris",
            category: "github",
          },
        ],
      },
      {
        slug: "death-road-protocol",
        title: "Death Road Protocol",
        type: "Juego de terminal",
        description:
          "Juego arcade de conducción infinito desarrollado en Bash puro y sin librerías. Esquiva el tráfico, recoge power-ups y sobrevive a medida que la velocidad aumenta.",
        stack: ["Bash"],
        frame: "terminal-contained",
        accent: "var(--color-deathroad)",
        inDevelopment: false,
        featured: false,
        imageAlt: "Death Road Protocol ejecutándose en una terminal",
        caption: "Un juego de conducción infinito en Bash sin librerías.",
        figure: "04",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/Guillermo-Mora/DeathRoadProtocol",
            category: "github",
          },
        ],
      },
    ],
  },
  stack: {
    id: "stack",
    label: "Stack",
    title: "Herramientas que uso.",
    description:
      "Un conjunto de herramientas prácticas construido entre prácticas, estudios y proyectos personales.",
    coreLabel: "Principal",
    core: sharedCore,
    groupsLabel: "También he trabajado con",
    groups: [
      {
        label: "Android",
        items: ["Jetpack Compose", "Kotlin Multiplatform", "Room", "Material 3"],
      },
      {
        label: "Backend y datos",
        items: [
          "Ktor",
          "Exposed",
          "Spring Boot",
          "PostgreSQL",
          "MySQL",
          "SQL Server",
        ],
      },
      {
        label: "Lenguajes",
        items: ["Kotlin", "Java", "SQL", "Bash", "HTML/CSS"],
      },
      {
        label: "Herramientas",
        items: [
          "Linux",
          "Terminal",
          "Git/GitHub",
          "Postman",
          "Docker",
          "Gradle",
          "Testcontainers",
        ],
      },
      {
        label: "Flujo asistido por IA",
        items: ["SDD", "Claude", "DeepSeek"],
      },
    ],
  },
  experience: {
    id: "experience",
    label: "Experiencia",
    title: "Dónde he trabajado.",
    description:
      "Tres prácticas en Android, desarrollo full-stack y soporte técnico.",
    entries: [
      {
        role: "Desarrollo Full-Stack [Prácticas]",
        company: "UPV",
        location: "Valencia, España",
        summary:
          "Diseñé y construí desde cero una aplicación full-stack para gestionar las ausencias del profesorado y las guardias.",
        date: "Abril – Junio 2026",
      },
      {
        role: "Desarrollo de Software y Business Intelligence [Prácticas]",
        company: "Ahora Software",
        location: "Valencia, España",
        summary:
          "Trabajé con herramientas de BI, bases de datos y frontend, y construí aplicaciones low-code.",
        date: "Mayo 2025 · 1 mes",
        note: "Prácticas intensivas de un mes",
      },
      {
        role: "Desarrollo Web y Soporte Técnico [Prácticas]",
        company: "Doctor Phone",
        location: "Valencia, España",
        summary:
          "Creé el sitio web de la tienda y realicé soporte técnico: atención al cliente, reparación de dispositivos y mantenimiento de equipos.",
        date: "Abril – Junio 2024",
      },
    ],
  },
  about: {
    id: "about",
    label: "Sobre mí",
    title: "Android nativo, curioso por defecto.",
    description:
      "La persona detrás de los proyectos, los idiomas que hablo y los estudios que hay detrás del trabajo.",
    bio: [
      "Soy Guillermo Mora Mortes, desarrollador Android en Valencia. Creo aplicaciones Android nativas con Kotlin y Jetpack Compose, centrado en software útil que la gente realmente use.",
      "Creativo por naturaleza y entusiasta de Linux y del self-hosting, me gusta entender cómo funcionan las cosas antes de hacerlas mías.",
    ],
    portraitAlt: "Retrato de Guillermo Mora Mortes",
    portraitCaption: "Guillermo Mora Mortes, Valencia",
    languagesLabel: "Idiomas",
    languages: ["Español — nativo", "Catalán — nativo", "Inglés — avanzado"],
    educationLabel: "Formación",
    educationId: "education",
    education: [
      {
        title:
          "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)",
        place: "IES Serpis",
        location: "Valencia, España",
        date: "2024 – 2026",
        grade: "8,94/10 · Distinción",
      },
      {
        title: "Técnico en Sistemas Microinformáticos y Redes (SMR)",
        place: "IES Serpis",
        location: "Valencia, España",
        date: "2022 – 2024",
        grade: "8,92/10",
      },
      {
        title: "Educación Secundaria Obligatoria",
        place: "IES La Patacona",
        location: "Valencia, España",
        date: "2017 – 2021",
        grade: "8,2/10",
      },
    ],
  },
  contact: {
    id: "contact",
    label: "Contacto",
    title: "Construyamos algo útil.",
    description:
      "Abierto a puestos junior de Android y prácticas en Valencia o en remoto.",
    email: "guillermomora@tutamail.com",
    emailLabel: "Correo",
    emailCopyLabel: "Copiar correo",
    emailCopiedLabel: "Correo copiado",
    emailCopyErrorLabel: "No se pudo copiar. Selecciona la dirección.",
    linksLabel: "Perfiles",
    links: [
      {
        id: "github",
        label: "GitHub",
        value: "github.com/Guillermo-Mora",
        url: "https://github.com/Guillermo-Mora",
        category: "github",
      },
      {
        id: "linkedin",
        label: "LinkedIn",
        value: "linkedin.com/in/guillermo-mora-mortes",
        url: "https://www.linkedin.com/in/guillermo-mora-mortes-b071a034a/",
        category: "linkedin",
      },
    ],
    cv: {
      label: "Descargar CV",
      href: "/cv/CV_GuillermoMoraMortes_es.pdf",
      description: "PDF · Español",
    },
  },
  footer: {
    timeLabel: "Hora en Valencia",
    backToTop: "Volver arriba",
    credits: "© 2026 Guillermo Mora Mortes",
    builtWith: "Hecho con Astro",
    languageLabel: "Idioma",
  },
  a11y: {
    externalLink: "se abre en una pestaña nueva",
    languageToggle: "Cambiar idioma",
    currentLanguage: "Idioma actual",
    mainNavigation: "Navegación principal",
    mobileNavigation: "Navegación de secciones",
    cvDownloadLabel: "Descargar CV (PDF)",
    copyEmailLabel: "Copiar dirección de correo",
    emailCopiedStatus: "Correo copiado al portapapeles",
    copyFailedStatus: "No se pudo copiar la dirección de correo",
    projectLinks: "Enlaces del proyecto",
    projectStack: "Tecnologías del proyecto",
    portraitFigure: "Retrato",
    educationHeading: "Formación",
    experienceHeading: "Experiencia",
  },
};
