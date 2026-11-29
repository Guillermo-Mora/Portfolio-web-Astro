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
  tier: "primary" | "secondary";
  description: string;
  stack: string[];
  frame: ProjectFrame;
  accent: string;
  inDevelopment: boolean;
  imageAlt: string;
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
  secondaryCta: string;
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
    inDevelopment: string;
    secondaryLabel: string;
    projects: ProjectContent[];
  };
  stack: {
    id: string;
    label: string;
    title: string;
    coreLabel: string;
    core: CoreTech[];
    groups: StackGroup[];
  };
  experience: {
    id: string;
    label: string;
    title: string;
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
    backToTop: string;
    credits: string;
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
      "Guillermo Mora Mortes — Native Android Developer in Valencia | Available immediately",
    description:
      "Guillermo Mora Mortes is a native Android developer in Valencia, available immediately for junior roles and internships, working with Kotlin, Jetpack Compose and Room.",
    ogLocale: "en_US",
    ogLocaleAlternate: "es_ES",
    ogImageAlt: "Guillermo Mora Mortes, native Android developer in Valencia",
  },
  navigation: [
    { id: "projects", label: "Projects" },
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
  ],
  skipLink: "Skip to content",
  hero: {
    name: "Guillermo Mora Mortes",
    role: "Native Android Developer",
    location: "Valencia, ES",
    availability: "Available immediately for junior roles and internships",
    intro:
      "Native Android developer focused on useful software people actually use, working with Kotlin and Jetpack Compose.",
    secondaryCta: "Download CV",
  },
  work: {
    id: "projects",
    label: "Selected projects",
    title: "Selected projects",
    inDevelopment: "In development",
    secondaryLabel: "Mini games",
    projects: [
      {
        slug: "tennis-umpire",
        title: "Tennis Umpire",
        tier: "primary",
        description:
          "Native Android app for live tennis scoring and match management, with player and results tracking.",
        stack: ["Kotlin", "Jetpack Compose", "Room", "Android"],
        frame: "phone",
        accent: "var(--color-android)",
        inDevelopment: true,
        imageAlt: "Tennis Umpire app shown on three Android phones",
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
        tier: "secondary",
        description:
          "Action-platformer where you control a karate fighter on a mission to rescue the city's heroes.",
        stack: ["Unity", "C#"],
        frame: "game",
        accent: "var(--color-karate)",
        inDevelopment: false,
        imageAlt: "Karate Sharp key art",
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
        tier: "secondary",
        description:
          "A recreation of the classic Tetris, built in Java with the Lanterna library to render the game entirely in the terminal.",
        stack: ["Java"],
        frame: "terminal",
        accent: "var(--color-term)",
        inDevelopment: false,
        imageAlt: "TermTetris running in a terminal window",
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
        tier: "secondary",
        description:
          "Endless arcade racer built in pure Bash without libraries. Dodge traffic, grab power-ups, and survive the escalating speed.",
        stack: ["Bash"],
        frame: "terminal-contained",
        accent: "var(--color-deathroad)",
        inDevelopment: false,
        imageAlt: "Death Road Protocol running in a terminal",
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
    coreLabel: "Core",
    core: sharedCore,
    groups: [
      {
        label: "Backend & data",
        items: ["Exposed", "Spring Boot", "MySQL", "SQL Server"],
      },
      {
        label: "Languages",
        items: ["Java", "SQL", "Bash", "HTML/CSS"],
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
        items: [
          "Local Ollama",
          "OpenCode",
          "Qwen Coder",
          "Claude Code",
          "SDD",
          "DeepSeek",
        ],
      },
    ],
  },
  experience: {
    id: "experience",
    label: "Experience",
    title: "Work experience",
    entries: [
      {
        role: "Full-Stack Developer Intern",
        company: "UPV",
        location: "Valencia, Spain",
        summary:
          "Designed and built a full-stack application from scratch to manage teacher absences and on-call shifts.",
        date: "April – June 2026",
      },
      {
        role: "Software Development & BI Intern",
        company: "Ahora Software",
        location: "Valencia, Spain",
        summary:
          "Worked with BI tools, databases and frontend, and built low-code applications.",
        date: "May 2025",
      },
      {
        role: "Web Development & Technical Support Intern",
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
      "I'm Guillermo Mora Mortes, a native Android developer based in Valencia. I work with Kotlin and Jetpack Compose, focusing on useful software that people actually use.",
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
        grade: "8.94/10 · Highest honours (top of class)",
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
    backToTop: "Back to top",
    credits: "© 2026 Guillermo Mora Mortes",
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
      "Guillermo Mora Mortes — Desarrollador Android nativo en Valencia | Disponible inmediatamente",
    description:
      "Guillermo Mora Mortes es desarrollador Android nativo en Valencia y está disponible inmediatamente para puestos junior y prácticas. Trabaja con Kotlin, Jetpack Compose y Room.",
    ogLocale: "es_ES",
    ogLocaleAlternate: "en_US",
    ogImageAlt: "Guillermo Mora Mortes, desarrollador Android nativo en Valencia",
  },
  navigation: [
    { id: "projects", label: "Proyectos" },
    { id: "experience", label: "Experiencia" },
    { id: "contact", label: "Contacto" },
  ],
  skipLink: "Saltar al contenido",
  hero: {
    name: "Guillermo Mora Mortes",
    role: "Desarrollador Android nativo",
    location: "Valencia, ES",
    availability: "Disponible inmediatamente para puestos junior y prácticas",
    intro:
      "Desarrollador Android nativo centrado en software útil que la gente realmente use, trabajando con Kotlin y Jetpack Compose.",
    secondaryCta: "Descargar CV",
  },
  work: {
    id: "projects",
    label: "Proyectos seleccionados",
    title: "Proyectos seleccionados",
    inDevelopment: "En desarrollo",
    secondaryLabel: "Minijuegos",
    projects: [
      {
        slug: "tennis-umpire",
        title: "Tennis Umpire",
        tier: "primary",
        description:
          "Aplicación Android nativa para llevar marcadores de tenis en vivo, gestión de partidos, seguimiento de jugadores y resultados.",
        stack: ["Kotlin", "Jetpack Compose", "Room", "Android"],
        frame: "phone",
        accent: "var(--color-android)",
        inDevelopment: true,
        imageAlt: "Aplicación Tennis Umpire mostrada en tres teléfonos Android",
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
        tier: "secondary",
        description:
          "Juego de acción y plataformas en el que controlas a un luchador de kárate en una misión para rescatar a los héroes de la ciudad.",
        stack: ["Unity", "C#"],
        frame: "game",
        accent: "var(--color-karate)",
        inDevelopment: false,
        imageAlt: "Ilustración de Karate Sharp",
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
        tier: "secondary",
        description:
          "Recreación del clásico Tetris, creada en Java usando la librería Lanterna para renderizar el juego completamente en la terminal.",
        stack: ["Java"],
        frame: "terminal",
        accent: "var(--color-term)",
        inDevelopment: false,
        imageAlt: "TermTetris ejecutándose en una ventana de terminal",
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
        tier: "secondary",
        description:
          "Juego arcade de conducción infinito desarrollado en Bash puro y sin librerías. Esquiva el tráfico, recoge power-ups y sobrevive a medida que la velocidad aumenta.",
        stack: ["Bash"],
        frame: "terminal-contained",
        accent: "var(--color-deathroad)",
        inDevelopment: false,
        imageAlt: "Death Road Protocol ejecutándose en una terminal",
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
    coreLabel: "Principal",
    core: sharedCore,
    groups: [
      {
        label: "Backend y datos",
        items: ["Exposed", "Spring Boot", "MySQL", "SQL Server"],
      },
      {
        label: "Lenguajes",
        items: ["Java", "SQL", "Bash", "HTML/CSS"],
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
        items: [
          "Local Ollama",
          "OpenCode",
          "Qwen Coder",
          "Claude Code",
          "SDD",
          "DeepSeek",
        ],
      },
    ],
  },
  experience: {
    id: "experience",
    label: "Experiencia",
    title: "Experiencia laboral",
    entries: [
      {
        role: "Desarrollador Full-Stack en prácticas",
        company: "UPV",
        location: "Valencia, España",
        summary:
          "Diseñé y construí desde cero una aplicación full-stack para gestionar las ausencias del profesorado y las guardias.",
        date: "Abril – Junio 2026",
      },
      {
        role: "Desarrollo de Software y BI en prácticas",
        company: "Ahora Software",
        location: "Valencia, España",
        summary:
          "Trabajé con herramientas de BI, bases de datos y frontend, y construí aplicaciones low-code.",
        date: "Mayo 2025",
      },
      {
        role: "Desarrollo Web y Soporte Técnico en prácticas",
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
      "Soy Guillermo Mora Mortes, desarrollador Android nativo en Valencia. Trabajo con Kotlin y Jetpack Compose, centrado en software útil que la gente realmente use.",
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
        grade: "8,94/10 · Matrícula de honor (mejor media de la promoción)",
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
    backToTop: "Volver arriba",
    credits: "© 2026 Guillermo Mora Mortes",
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
