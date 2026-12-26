// Todos los textos y enlaces del portafolio. Para cambiar algo, edita solo este archivo.

export type Link = { label: string; url: string }

export type Project = {
  name: string
  image: { src: string; alt: string; width: number; height: number }
  description: string
  highlight: { title: string; text: string }
  tech: string
  links: Link[]
}

export const hero = {
  title: 'Desarrollo aplicaciones que resuelven problemas reales, con la IA como aliada.',
  greeting:
    'Hola, mucho gusto. Mi nombre es Gustavo Andrés, soy tecnólogo en Análisis y Desarrollo de Software y resido en la ciudad de Barranquilla. Me especializo en aplicaciones web y móviles, y también tengo experiencia en soporte técnico de nivel 1.',
}

export const projects: Project[] = [
  {
    name: 'J&G Store',
    image: { src: '/proyectos/jg-store.webp', alt: 'Portada de la tienda J&G Store', width: 1200, height: 636 },
    description:
      'Tienda en línea donde el cliente elige sus productos y el pedido llega armado a WhatsApp. Tiene un panel para administrar productos y combos.',
    highlight: {
      title: 'Qué me aporta',
      text: 'Le da presencia en internet a mi propio negocio: me ayuda a darlo a conocer y a recibir los pedidos con toda la información.',
    },
    tech: 'React, Firebase y GitHub Actions',
    links: [
      { label: 'Visitar la tienda', url: 'https://jg-store-2f14f.web.app/' },
      { label: 'Ver el código', url: 'https://github.com/TobiasJr2809/jg-store' },
    ],
  },
  {
    name: 'Mis Finanzas',
    image: {
      src: '/proyectos/mis-finanzas.webp',
      alt: 'Pantalla de inicio de Mis Finanzas con datos de ejemplo',
      width: 1200,
      height: 750,
    },
    description:
      'App de finanzas personales. En el celular guarda todo sin internet y se sincroniza con la nube al volver la conexión.',
    highlight: {
      title: 'Qué me aporta',
      text: 'Control real de mi dinero: veo lo que gasto y lo que me llega, sé quién me debe y pongo límites a mis gastos.',
    },
    tech: 'React Native, Expo, TypeScript, SQLite y Supabase',
    links: [{ label: 'Probar como invitado', url: 'https://mi-billetera.expo.app/invitado' }],
  },
  {
    name: 'Mesa de ayuda',
    image: {
      src: '/proyectos/mesa-de-ayuda.webp',
      alt: 'Bandeja del técnico en Mesa de ayuda',
      width: 1200,
      height: 750,
    },
    description:
      'Quien tiene una falla la reporta y sigue su arreglo. El técnico atiende todo desde una bandeja, con tablero y control de equipos.',
    highlight: {
      title: 'Proyecto personal',
      text: 'Une las dos áreas en las que me muevo: el desarrollo de software y el soporte técnico.',
    },
    tech: 'React, TypeScript y Supabase',
    links: [
      { label: 'Probar como invitado', url: 'https://mesa-ayuda-gustavo.web.app' },
      { label: 'Ver el código', url: 'https://github.com/TobiasJr2809/mesa-ayuda' },
    ],
  },
]

export const method = {
  steps: [
    {
      title: 'Planear',
      text: 'Defino el problema y el alcance. Con la IA comparo soluciones antes de escribir código.',
    },
    {
      title: 'Construir',
      text: 'Avanzo por etapas. La IA agiliza la escritura del código y yo apruebo cada cambio.',
    },
    { title: 'Verificar', text: 'Pruebo en el celular y en el navegador, y corrijo antes de publicar.' },
  ],
  certificate: 'Me certifiqué en Generative AI: Prompt Engineering, de IBM, en 2025.',
}

export const background = [
  {
    title: 'Experiencia',
    items: [
      {
        name: 'Harinera Pardo S.A., PIMSA',
        detail: 'Aprendiz SENA, área de Tecnología. 6 meses entre 2025 y 2026, en Malambo.',
        note: 'Soporte de nivel 1 a usuarios internos, mantenimiento de equipos, cámaras de seguridad e inventario.',
      },
    ],
  },
  {
    title: 'Estudios',
    items: [
      { name: 'Ingeniería Informática', detail: 'UNIR, en curso desde 2026' },
      { name: 'Tecnólogo en Análisis y Desarrollo de Software', detail: 'SENA, 2024 a 2026' },
      { name: 'Técnico en Programación de Software', detail: 'SENA, 2022 a 2023' },
    ],
  },
  {
    title: 'Certificaciones',
    items: [
      { name: 'Generative AI: Prompt Engineering', detail: 'IBM, 2025' },
      { name: 'Soporte en TI Nivel 1', detail: '2026' },
      { name: 'IT Essentials y redes', detail: 'Cisco Networking Academy, 2024 a 2025' },
      { name: 'Análisis de Datos, nivel básico', detail: 'Talento Tech, 2025' },
    ],
  },
]

export const contact = {
  title: 'Me encantaría hacer parte de tu equipo',
  text: 'Estoy buscando una oportunidad en desarrollo de software o soporte técnico. Si crees que puedo aportar en lo que estás construyendo, escríbeme o llámame y conversamos.',
  email: 'gustavovargasmm@gmail.com',
  phone: { label: '311 2490110', international: '573112490110' },
  linkedin: {
    label: 'Gustavo Andrés Tobias Vargas',
    url: 'https://www.linkedin.com/in/gustavo-andr%C3%A9s-tobias-vargas-85b860332/',
  },
  github: { label: 'TobiasJr2809', url: 'https://github.com/TobiasJr2809' },
}
