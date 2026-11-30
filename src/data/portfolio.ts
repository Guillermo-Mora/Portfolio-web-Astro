export type Locale = "en" | "es";

export type ProjectSlug =
  | "tennis-umpire"
  | "pachli"
  | "karate-sharp"
  | "term-tetris"
  | "death-road-protocol";

export type ProjectFrame = "image" | "game" | "terminal";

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
  seed: string;
  inDevelopment: boolean;
  imageAlt: string;
  links: ProjectLink[];
}

export interface ThemeContent {
  paletteLabel: string;
  personalName: string;
  personalSeed: string;
  usePalette: string;
  activeLabel: string;
  statusApplied: string;
  themeToggle: string;
  toLight: string;
  toDark: string;
}

export interface SeedOption {
  id: string;
  label: string;
  seed: string;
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
  /** Bullet points with concrete achievements or responsibilities. */
  highlights: string[];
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
}

export interface HeroContent {
  name: string;
  location: string;
  availability: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface PortfolioContent {
  locale: Locale;
  htmlLang: string;
  role: string;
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
    title: string;
    inDevelopment: string;
    secondaryLabel: string;
    projects: ProjectContent[];
  };
  stack: {
    id: string;
    title: string;
    coreLabel: string;
    core: CoreTech[];
    groups: StackGroup[];
  };
  experience: {
    id: string;
    title: string;
    entries: ExperienceEntry[];
  };
  about: {
    id: string;
    title: string;
    bio: string[];
    portraitAlt: string;
    languagesLabel: string;
    languages: string[];
    educationLabel: string;
    educationId: string;
    education: EducationEntry[];
  };
  contact: {
    id: string;
    title: string;
    email: string;
    emailLabel: string;
    linksLabel: string;
    emailCopyLabel: string;
    emailCopiedLabel: string;
    emailCopyErrorLabel: string;
    links: ContactLink[];
    cv: CvContent;
  };
  theme: ThemeContent;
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
  role: "Native Android developer",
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
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ],
  skipLink: "Skip to content",
  hero: {
    name: "Guillermo Mora Mortes",
    location: "Valencia, Spain",
    availability: "Available for junior roles and internships",
    intro:
      "Native Android developer focused on building useful software people actually use.",
    primaryCta: "View projects",
    secondaryCta: "Download CV",
  },
  work: {
    id: "projects",
    title: "Projects",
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
        frame: "image",
        seed: "#6b8e4e",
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
        slug: "pachli",
        title: "Pachli — Open Source Contributor",
        tier: "primary",
        description:
          "Native Android Mastodon client under the Nivenly Foundation.",
        stack: ["Android", "Kotlin", "XML Views"],
        frame: "image",
        seed: "#84418a",
        inDevelopment: false,
        imageAlt: "Pachli app shown on Android phone",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/pachli/pachli-android",
            category: "github",
          },
          {
            label: "Contributions",
            url: "https://pachli.app/pachli/2026/11/29/3.11.0-release.html",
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
        seed: "#d14b36",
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
        seed: "#9a7b3f",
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
        frame: "terminal",
        seed: "#2e6e7a",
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
    title: "Stack",
    coreLabel: "",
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
          "Claude Code",
          "OpenCode",
          "Local Ollama",
          "Spec Driven Development",
          "OpenSpec",
        ],
      },
    ],
  },
  experience: {
    id: "experience",
    title: "Work experience",
    entries: [
      {
        role: "Full-Stack Developer Intern",
        company: "UPV",
        location: "Valencia, Spain",
        summary:
          "Led a 3-person team building an internal app for teacher absences and on-call shifts, replacing the school's paper process.",
        highlights: [
          "Ran requirements gathering with teachers and designed the PostgreSQL schema and the automatic shift-assignment logic.",
          "Led sprints end to end — board, task assignment, meetings, PR reviews — and wrote the largest share of the Kotlin/Ktor + Kotlin Multiplatform codebase.",
          "Presented it to the school, which expressed interest in funding completion; scope exceeded the term, leaving the app partially implemented."
        ],
        date: "April – June 2026",
      },
      {
        role: "Software Development & BI Intern",
        company: "Ahora Software",
        location: "Valencia, Spain",
        summary:
          "100-hour training internship covering BI, low-code development and ERP, working hands-on with realistic SQL Server databases.",
        highlights: [
          "Practised SQL Server querying on realistic databases, writing and optimising queries to retrieve exactly the needed data as efficiently as possible.",
          "Built reporting dashboards in Power BI and a second BI tool, on real SQL Server data.",
          "Developed a low-code Pokémon card inventory app in Flexygo — full CRUD over your collection — including its frontend design.",
          "Completed introductory training in frontend web development and in the company's Ahora 5 ERP."
        ],
        date: "May 2025",
      },
      {
        role: "Web Development & Technical Support Intern",
        company: "Doctor Phone",
        location: "Valencia, Spain",
        summary:
          "Mobile-device and computer repair shop in Valencia; I owned its web presence and visual identity alongside day-to-day technical support.",
        highlights: [
          "Built the shop's website from scratch in HTML, CSS and JavaScript and worked on its local SEO, which moved it noticeably up the results for mobile-repair searches in Valencia.",
          "Designed a new logo and in-store poster from scratch in Inkscape; the shop adopted both and put the poster in its window.",
          "Ran the shop's social media to widen its reach and bring in new customers.",
          "Covered customer service, mobile and computer repair and maintenance, and store inventory management."
        ],
        date: "April – June 2024",
      },
    ],
  },
  about: {
    id: "about",
    title: "A bit about me",
    bio: [
      "I started at 17 flashing custom ROMs onto a cheap phone nobody supported, and after weeks of testing ended up publishing the guide to the only compatible GSI on XDA Developers. That urge to open things up and see how they work led me to Kotlin and Android.",
      "Linux and self-hosting take up a good part of my free time: I like tinkering with the system, hosting my own services and keeping everything under my control. I'm also into hardware — building my own machines and poking at them. When I'm not doing any of that, you'll find me playing tennis, padel or running."
    ],
    portraitAlt: "Portrait of Guillermo Mora Mortes",
    languagesLabel: "Spoken languages",
    languages: ["Spanish — native", "Catalan — native", "English — C1 advanced"],
    educationLabel: "Education",
    educationId: "education",
    education: [
      {
        title:
          "Higher Technician in Multi-platform Applications Development",
        place: "IES Serpis",
        location: "Valencia, Spain",
        date: "2024 – 2026",
        grade: "8.94/10 · Distinction",
      },
      {
        title: "Technician in Microcomputer Systems and Networks",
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
    title: "Let's build something useful.",
    email: "guillermomora@tutamail.com",
    emailLabel: "Email",
    linksLabel: "Elsewhere",
    emailCopyLabel: "Copy email",
    emailCopiedLabel: "Email copied",
    emailCopyErrorLabel: "Could not copy. Select the address instead.",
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
    },
  },
  theme: {
    paletteLabel: "Palette",
    personalName: "Portrait",
    personalSeed: "#4a5e82",
    usePalette: "Use this palette",
    activeLabel: "Active palette",
    statusApplied: "palette applied",
    themeToggle: "Theme",
    toLight: "Switch to light theme",
    toDark: "Switch to dark theme",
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
  role: "Desarrollador Android nativo",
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
    { id: "about", label: "Sobre mí" },
    { id: "contact", label: "Contacto" },
  ],
  skipLink: "Saltar al contenido",
  hero: {
    name: "Guillermo Mora Mortes",
    location: "Valencia, España",
    availability: "Disponible para puestos junior y prácticas",
    intro:
      "Desarrollador Android nativo centrado en crear software útil que la gente realmente use.",
    primaryCta: "Ver proyectos",
    secondaryCta: "Descargar CV",
  },
  work: {
    id: "projects",
    title: "Proyectos",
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
        frame: "image",
        seed: "#6b8e4e",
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
        slug: "pachli",
        title: "Pachli — Contribuidor Open Source",
        tier: "primary",
        description:
          "Cliente Android nativo de Mastodon bajo la Nivenly Foundation.",
        stack: ["Android", "Kotlin", "XML Views"],
        frame: "image",
        seed: "#84418a",
        inDevelopment: false,
        imageAlt: "Aplicación Pachli mostrada en teléfono Android",
        links: [
          {
            label: "GitHub",
            url: "https://github.com/pachli/pachli-android",
            category: "github",
          },
          {
            label: "Contribuciones",
            url: "https://pachli.app/pachli/2026/11/29/3.11.0-release.html",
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
        seed: "#d14b36",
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
        seed: "#9a7b3f",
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
        frame: "terminal",
        seed: "#2e6e7a",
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
    title: "Stack",
    coreLabel: "",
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
          "Claude Code",
          "OpenCode",
          "Local Ollama",
          "Spec Driven Development",
          "OpenSpec",
        ],
      },
    ],
  },
  experience: {
    id: "experience",
    title: "Experiencia laboral",
    entries: [
      {
        role: "Desarrollador Full-Stack en prácticas",
        company: "UPV",
        location: "Valencia, España",
        summary:
          "Dirigí un equipo de 3 personas en la creación de una aplicación interna para gestionar ausencias y guardias del profesorado, sustituyendo el proceso en papel del centro.",
        highlights: [
          "Lideré la toma de requisitos con el profesorado y diseñé el esquema de base de datos en PostgreSQL y la lógica de asignación automática de guardias.",
          "Dirigí los sprints de principio a fin —tablero, asignación de tareas, reuniones y revisión de pull requests— y escribí la mayor parte del código del proyecto en Kotlin/Ktor + Kotlin Multiplatform.",
          "Presenté el proyecto al centro, que mostró interés en financiar su finalización; el alcance superó el trimestre y la app quedó parcialmente implementada."
        ],
        date: "Abril – Junio 2026",
      },
      {
        role: "Desarrollo de Software y BI en prácticas",
        company: "Ahora Software",
        location: "Valencia, España",
        summary:
          "Prácticas formativas de 100 horas en BI, desarrollo low-code y ERP, trabajando con bases de datos SQL Server realistas.",
        highlights: [
          "Practiqué consultas sobre SQL Server en bases de datos realistas, escribiendo y optimizando queries para obtener exactamente los datos necesarios de la forma más eficiente posible.",
          "Construí dashboards en Power BI y en una segunda herramienta de BI, sobre datos reales de SQL Server.",
          "Desarrollé una aplicación low-code de inventario de cartas Pokémon en Flexygo —con gestión completa del inventario— incluyendo el diseño frontend.",
          "Completé formación introductoria en desarrollo web frontend y en el ERP de la empresa, Ahora 5."
        ],
        date: "Mayo 2025",
      },
      {
        role: "Desarrollo Web y Soporte Técnico en prácticas",
        company: "Doctor Phone",
        location: "Valencia, España",
        summary:
          "Tienda de reparación de móviles y ordenadores en Valencia; me encargué de su presencia web y su identidad visual además del soporte técnico diario.",
        highlights: [
          "Desarrollé la web de la tienda desde cero en HTML, CSS y JavaScript y trabajé su SEO local, lo que la subió notablemente en los resultados de búsqueda de reparación de móviles en Valencia.",
          "Diseñé desde cero un nuevo logo y un cartel para el local con Inkscape; la tienda adoptó ambos y colgó el cartel en su escaparate.",
          "Gestioné las redes sociales de la tienda para ampliar su alcance y atraer nuevos clientes.",
          "Cubrí atención al cliente, reparación y mantenimiento de móviles y ordenadores, y gestión del inventario del local."
        ],
        date: "Abril – Junio 2024",
      },
    ],
  },
  about: {
    id: "about",
    title: "Un poco sobre mí",
    bio: [
      "Empecé a los 17 flasheando custom ROMs en un móvil barato que nadie soportaba, y tras semanas de pruebas acabé publicando en XDA Developers la guía de la única GSI compatible. Ese afán por abrir las cosas y ver cómo funcionan me llevó a Kotlin y a Android.",
      "Linux y el self-hosting ocupan buena parte de mi tiempo libre: me gusta trastear con el sistema, hostear mis propios servicios y tenerlo todo bajo control. También me gusta el hardware —montar mis equipos y cacharrear con ellos—. Y cuando no estoy con nada de eso, me encontrarás jugando a tenis, pádel o saliendo a correr."
    ],
    portraitAlt: "Retrato de Guillermo Mora Mortes",
    languagesLabel: "Idiomas",
    languages: ["Español — nativo", "Catalán — nativo", "Inglés — C1 avanzado"],
    educationLabel: "Formación",
    educationId: "education",
    education: [
      {
        title:
          "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma",
        place: "IES Serpis",
        location: "Valencia, España",
        date: "2024 – 2026",
        grade: "8,94/10 · Matrícula de honor",
      },
      {
        title: "Técnico en Sistemas Microinformáticos y Redes",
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
    title: "Construyamos algo útil.",
    email: "guillermomora@tutamail.com",
    emailLabel: "Correo",
    linksLabel: "Enlaces",
    emailCopyLabel: "Copiar correo",
    emailCopiedLabel: "Correo copiado",
    emailCopyErrorLabel: "No se pudo copiar. Selecciona la dirección.",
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
    },
  },
  theme: {
    paletteLabel: "Paleta",
    personalName: "Retrato",
    personalSeed: "#4a5e82",
    usePalette: "Usar esta paleta",
    activeLabel: "Paleta activa",
    statusApplied: "paleta aplicada",
    themeToggle: "Tema",
    toLight: "Cambiar al tema claro",
    toDark: "Cambiar al tema oscuro",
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

export function seedOptions(content: PortfolioContent): SeedOption[] {
  return [
    {
      id: "personal",
      label: content.theme.personalName,
      seed: content.theme.personalSeed,
    },
    ...content.work.projects.map((project) => ({
      id: project.slug,
      label: project.title,
      seed: project.seed,
    })),
  ];
}
