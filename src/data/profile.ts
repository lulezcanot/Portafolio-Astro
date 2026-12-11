// Fuente única de datos personales. Todo sale del CV (CV_Lezcano Tirado Luis.pdf),
// del portafolio anterior, de GitHub y de los proyectos freelance. Edita aquí; no hay nada inventado.

export const profile = {
  name: 'Luis Lezcano Tirado',
  nameLines: ['Luis Lezcano', 'Tirado'],
  role: 'Programador Full Stack Jr',
  roleDetail: 'VTEX IO + React',
  city: 'Trujillo, Perú',
  timezone: 'America/Lima',
  availability: 'Abierto a oportunidades',
  email: 'luislezcano.04.05@gmail.com',
  cv: '/cv-luis-lezcano-tirado.pdf',
  summary:
    'Ingeniero de Sistemas egresado de la Universidad César Vallejo. Desarrollo y personalizo tiendas online sobre VTEX IO con React, TypeScript y Node.js: componentes del Store Framework, integraciones con APIs REST y GraphQL, y mejoras en tiendas que ya están en producción. Quiero seguir creciendo en Front End: interfaces dinámicas, eficientes y pensadas para quien las usa.',
  about: [
    'Soy Luis, de Trujillo. Estudié Ingeniería de Sistemas y me quedé con lo que más disfrutaba: la programación web.',
    'Desde febrero de 2025 trabajo en Consultora Transformación Digital, primero como practicante Frontend y desde diciembre como Programador Full Stack Junior. Desarrollo componentes del Store Framework de VTEX IO con React y TypeScript, conecto servicios con APIs REST y GraphQL, y resuelvo incidencias en tiendas que ya están en producción.',
    'En mis ratos libres hago webs para negocios de Trujillo: la de la Pizzería San Remo, con un configurador para armar tu pizza, y la de Savia Lounge.',
    'Fuera del código: gimnasio, música y básquet.',
  ],
  links: {
    linkedin: 'https://www.linkedin.com/in/luis-lezcano-tirado/',
    github: 'https://github.com/lulezcanot',
    instagram: 'https://www.instagram.com/luis_lezcanot/',
  },
} as const;

export type Experience = {
  company: string;
  /** Aclaración junto al nombre de la empresa; se toma de la primera entrada de cada empresa. */
  context?: string;
  role: string;
  from: string;
  to: string;
  points: string[];
};

// Las entradas de una misma empresa van seguidas: Timeline.astro las agrupa en un bloque.
export const experience: Experience[] = [
  {
    company: 'Consultora Transformación Digital S.A.C.',
    role: 'Programador Full Stack Junior',
    from: 'Dic 2025',
    to: 'Actualidad',
    points: [
      'Desarrollo y personalización de componentes del Store Framework de VTEX IO con React, TypeScript y Node.js.',
      'Servicios y funcionalidades custom adaptados a cada e-commerce.',
      'Integración con APIs REST y consultas GraphQL para gestionar el catálogo.',
      'Análisis y resolución de incidencias en aplicaciones VTEX, checkout y servicios de la plataforma.',
    ],
  },
  {
    company: 'Consultora Transformación Digital S.A.C.',
    role: 'Prácticas Preprofesionales Frontend',
    from: 'Feb 2025',
    to: 'Dic 2025',
    points: [
      'Desarrollo y mantenimiento de tiendas e-commerce con VTEX IO y React.',
      'Maquetación, componentes custom, optimización del rendimiento y mejora de la experiencia de usuario.',
    ],
  },
  {
    company: 'Freelance',
    context: 'En mis ratos libres, en paralelo a mi trabajo en la consultora.',
    role: 'Desarrollador web freelance',
    from: 'Oct 2026',
    to: 'Actualidad',
    points: [
      'Webs para negocios de Trujillo: Pizzería San Remo y Savia Lounge.',
      'Diseño y desarrollo completo con Astro y TypeScript, hasta la publicación.',
      'Configurador de pizzas, carta de servicios y pedidos o reservas directo por WhatsApp.',
    ],
  },
];

export const timeline = [
  { year: '2003', text: 'Nace en Trujillo, Perú.' },
  { year: '2021', text: 'Empieza Ingeniería de Sistemas en la Universidad César Vallejo.' },
  { year: '2023', text: 'Route66 (Big Data) y MediScan (redes neuronales): proyectos de la universidad.' },
  { year: '2024', text: 'Empieza con React y arma sus primeros proyectos en GitHub.' },
  { year: '2025', text: 'Egresa de Ingeniería de Sistemas. En febrero entra a Consultora Transformación Digital como practicante Frontend.' },
  { year: 'Dic 2025', text: 'Pasa a Programador Full Stack Junior: tiendas VTEX IO + React.' },
  { year: 'Oct 2026', text: 'En sus ratos libres, sin dejar la consultora, empieza a hacer webs freelance: Pizzería San Remo y Savia Lounge.' },
] as const;

export const skills = [
  { group: 'Front End', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Next.js', 'Astro'] },
  { group: 'E-commerce', items: ['VTEX IO', 'Store Framework', 'VTEX Toolbelt'] },
  { group: 'Backend e integraciones', items: ['Node.js', 'APIs REST', 'GraphQL', 'NestJS'] },
  { group: 'Bases de datos', items: ['SQL', 'PostgreSQL', 'MySQL', 'NoSQL'] },
  { group: 'Datos', items: ['ETL', 'Data Mart', 'Cubo OLAP', 'Power BI'] },
  { group: 'Lenguajes y diseño', items: ['Java', 'UML', 'Diseño orientado a objetos', 'Metodologías de análisis'] },
  { group: 'Equipo y herramientas', items: ['Git', 'GitHub', 'Bitbucket', 'Jira', 'Scrum', 'Microsoft Azure'] },
  { group: 'IA aplicada', items: ['Claude Code', 'ChatGPT', 'Agentes y automatización'] },
  { group: 'Base', items: ['Redes', 'Ciberseguridad (fundamentos)', 'Excel intermedio'] },
] as const;

export const marquee = [
  'React',
  'VTEX IO',
  'TypeScript',
  'JavaScript',
  'Node.js',
  'GraphQL',
  'Next.js',
  'Astro',
  'HTML',
  'CSS',
  'Java',
  'SQL',
  'NoSQL',
  'Power BI',
  'Git',
  'Scrum',
] as const;

export const nav = [
  { href: '#sobre-mi', label: 'Sobre mí' },
  { href: '#casos', label: 'Casos' },
  { href: '#trayectoria', label: 'Trayectoria' },
  { href: '#stack', label: 'Stack' },
  { href: '#contacto', label: 'Contacto' },
] as const;
