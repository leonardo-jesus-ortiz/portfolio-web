export const personalInfo = {
  name: "Jesús Ortiz",
  fullName: "Leonardo Jesús Ortiz",
  email: "jesus.l.ortiz11@gmail.com",
  github: "https://github.com/leonardo-jesus-ortiz",
  linkedin: "https://www.linkedin.com/in/jesus-ortiz-dev-fullstack",
  location: "Buenos Aires, Argentina",
};

export const content = {
  es: {
    nav: {
      about: "Sobre mí",
      projects: "Proyectos",
      stack: "Stack",
      education: "Formación",
      contact: "Contacto",
    },
    hero: {
      badge: "Disponible para roles Junior / Trainee",
      role: "Desarrollador Web Full Stack Jr.",
      summary:
        "Estudiante de la Tecnicatura Universitaria en Programación (UTN). Construyo aplicaciones web completas con React, Node.js y bases de datos SQL/NoSQL.",
      ctaProjects: "Ver proyectos",
      ctaCv: "Descargar CV",
      cvFile: "/cv/CV de Leonardo Jesús Ortiz Full Stack.pdf",
    },
    about: {
      title: "Sobre mí",
      image: "/images/perfil.jpeg",
      paragraphs: [
        "Soy estudiante de la Tecnicatura Universitaria en Programación en la UTN y me apasiona construir software que resuelva problemas reales, desde la lógica del backend y las bases de datos hasta una interfaz clara y rápida para el usuario.",
        "Aprendo mejor metiendo mano en proyectos concretos: investigar, depurar y dejar las cosas funcionando en producción. Busco mi primera experiencia formal en un equipo donde pueda aportar código limpio, curiosidad técnica y seguir creciendo todos los días.",
      ],
      highlights: [
        "Enfoque práctico",
        "Trabajo en equipo",
        "Aprendizaje continuo",
      ],
    },
    projectsTitle: "Proyectos Destacados",
    projects: [
      {
        title: "Laberinto del Tesoro",
        description:
          "Juego web multijugador en tiempo real desplegado en producción. Incluye lógica de salas con Socket.IO, panel de administración, métricas de jugadores e integración real con la API de Mercado Pago.",
        image: "/images/laberinto.png",
        tech: ["Node.js", "Express", "Socket.IO", "Mercado Pago API", "Render"],
        repo: "https://github.com/leonardo-jesus-ortiz/Laberinto-del-Tesoro-frontend",
        demo: "https://laberintodeltesoro.com",
      },
      {
        title: "TecnoPro E-commerce",
        description:
          "Tienda online responsive desarrollada en React. Gestión dinámica de catálogo, filtros por categoría, carrito de compras persistente y consumo de APIs REST.",
        image: "/images/tecnopro.png",
        tech: ["React", "JavaScript", "REST API", "CSS / Responsive"],
        repo: "https://github.com/HectorOdato/Ecommerce-cudi-Frontend-grupo7",
        demo: "https://trabajo-final-cudi-frontend-grupo7.vercel.app/",
      },
    ],
    stackTitle: "Stack Técnico",
    educationTitle: "Formación y Certificaciones",
    education: [
      {
        title: "Tecnicatura Universitaria en Programación",
        institution: "Universidad Tecnológica Nacional (UTN)",
        period: "En curso",
      },
      {
        title: "Database Programming with PL/SQL",
        institution: "Oracle Academy",
        period: "Nov 2025",
      },
      {
        title: "Diplomatura en Desarrollo Web Full Stack",
        institution: "Formación Full Stack",
        period: "Completado",
      },
    ],
    contact: {
      title: "Hablemos",
      subtitle:
        "¿Buscás un desarrollador Junior con ganas de sumar valor desde el día uno? Escribime directo.",
      copy: "Copiar email",
      copied: "¡Email copiado!",
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      stack: "Tech Stack",
      education: "Education",
      contact: "Contact",
    },
    hero: {
      badge: "Open to Junior / Trainee roles",
      role: "Junior Full Stack Web Developer",
      summary:
        "Programming student at UTN (Argentina). I build end-to-end web applications using React, Node.js, and SQL/NoSQL databases.",
      ctaProjects: "View projects",
      ctaCv: "Download CV",
      cvFile: "/cv/CV Leonardo Jesus Ortiz (English).pdf",
    },
    about: {
      title: "About Me",
      image: "/images/perfil.jpeg",
      paragraphs: [
        "I'm a Programming student at UTN (Argentina) passionate about building software that solves real-world problems—from backend logic and databases to clean, responsive user interfaces.",
        "I learn best by working on hands-on projects: researching, debugging, and shipping real features to production. I'm looking for my first formal role on a dev team where I can contribute clean code, curiosity, and steady growth.",
      ],
      highlights: [
        "Hands-on builder",
        "Team player",
        "Continuous learner",
      ],
    },
    projectsTitle: "Featured Projects",
    projects: [
      {
        title: "Laberinto del Tesoro",
        description:
          "Real-time multiplayer web game running in production. Features Socket.IO game rooms, an admin dashboard, player analytics, and live Mercado Pago API integration.",
        image: "/images/laberinto.png",
        tech: ["Node.js", "Express", "Socket.IO", "Mercado Pago API", "Render"],
        repo: "https://github.com/leonardo-jesus-ortiz",
        demo: "https://tu-link-de-render.com",
      },
      {
        title: "TecnoPro E-commerce",
        description:
          "Responsive online store built with React. Includes dynamic product catalog, category filtering, shopping cart state management, and REST API integration.",
        image: "/images/tecnopro.png",
        tech: ["React", "JavaScript", "REST API", "CSS / Responsive"],
        repo: "https://github.com/leonardo-jesus-ortiz",
        demo: "",
      },
    ],
    stackTitle: "Tech Stack",
    educationTitle: "Education & Certifications",
    education: [
      {
        title: "University Technical Degree in Programming",
        institution: "National Technological University (UTN)",
        period: "In progress",
      },
      {
        title: "Database Programming with PL/SQL",
        institution: "Oracle Academy",
        period: "Nov 2025",
      },
      {
        title: "Full Stack Web Development Diploma",
        institution: "Full Stack Program",
        period: "Completed",
      },
    ],
    contact: {
      title: "Get in Touch",
      subtitle:
        "Looking for a Junior developer ready to contribute from day one? Reach out directly.",
      copy: "Copy email",
      copied: "Email copied!",
    },
  },
};

export const techStack = {
  Frontend: ["React", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
  Backend: ["Node.js", "Express", "Socket.IO", "REST APIs", "Python"],
  Databases: ["MySQL", "Oracle PL/SQL", "SQLite", "MongoDB"],
  Tools: ["Git", "GitHub", "Render", "Vercel", "Copilot / AI Tools"],
};
