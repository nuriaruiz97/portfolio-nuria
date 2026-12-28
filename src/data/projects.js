// Proyectos: alimentan las tarjetas de Inicio y las fichas de la página Proyectos.
// Los textos, en cada idioma, están en src/texts/, con el mismo slug.
// Sin `url`, la ficha no lleva el botón "Visitar la web" (por ejemplo, si la web ya no existe).
// Las imágenes salen del slug: public/assets/img/<slug>.jpg, <slug>-en-escritorio.jpg y <slug>-en-movil.jpg
export const projects = [
  {
    slug: "hiring-day",
    name: "Hiring Day 2027",
    design: true,
    domain: "eventos.nuclio.school/hiring-day",
    url: "/hiring-day/",
    tech: [
      "Figma",
      "HTML",
      "CSS",
      "JavaScript",
      "responsive",
      "UX Writing"
    ],
    company: "Nuclio Digital School"
  },
  {
    slug: "talauto",
    name: "talauto.com",
    design: false,
    domain: "talauto.com",
    url: "https://talauto.com",
    tech: [
      "HTML",
      "CSS",
      "SASS",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "Twig",
      "Phalcon",
      "SQL",
      "Git"
    ],
    company: "inventario.pro"
  },
  {
    slug: "aura-de-sepulveda",
    name: "auradesepulveda.com",
    design: true,
    domain: "auradesepulveda.com",
    url: "https://auradesepulveda.com",
    tech: [
      "Duda",
      "components",
      "responsive",
      "SEO",
      "genAi",
      "Salesforce"
    ],
    company: "beedigital"
  },
  {
    slug: "grupo-comauto",
    name: "Grupo Comauto",
    design: false,
    domain: "grupocomauto.es",
    url: "https://grupocomauto.es/",
    tech: [
      "HTML",
      "CSS",
      "SASS",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "Twig",
      "Phalcon",
      "SQL",
      "Git"
    ],
    company: "inventario.pro"
  },
  {
    slug: "onebox-training",
    name: "oneboxtraining.es",
    design: true,
    domain: "oneboxtraining.es",
    tech: [
      "Duda",
      "components",
      "responsive",
      "SEO",
      "genAi",
      "Salesforce"
    ],
    company: "beedigital"
  },
  {
    slug: "bella-machina",
    name: "bellamachina.es",
    design: false,
    domain: "bellamachina.es",
    url: "https://www.bellamachina.es/",
    tech: [
      "HTML",
      "CSS",
      "SASS",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "Twig",
      "Phalcon",
      "SQL",
      "Git"
    ],
    company: "inventario.pro"
  }
];
