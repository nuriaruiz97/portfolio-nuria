// Rediseño de páginas de nuclio.school: proceso y comparaciones de antes y después
export const process = [
  { mark: '20', title: 'Benchmark', text: 'Analicé la web de 20 competidores.' },
  { mark: '10', title: 'Selección', text: 'Me quedé con 10 para estudiarlos a fondo.' },
  { mark: '→', title: 'Conclusiones', text: 'Saqué las conclusiones que guiaron el rediseño.' },
  { mark: '</>', title: 'Diseño y desarrollo', text: 'Las llevé al diseño y al código de las nuevas páginas.' },
];

export const comparisons = [
  {
    title: 'Home',
    desktop: {
      subject: 'Home de Nuclio Digital School',
      before: { caption: 'La home anterior, en escritorio.', src: 'nuclio-digital-school-completa.jpg', width: 1200, height: 4186 },
      after: { caption: 'La home nueva. Diciembre de 2026.', src: 'nuclio-home-despues.jpg', width: 1595, height: 8000 },
    },
    mobile: {
      subject: 'Home de Nuclio Digital School',
      caption: 'La home, en móvil.',
      before: { src: 'nuclio-digital-school-en-movil.jpg', width: 289, height: 8000 },
      after: { src: 'nuclio-home-movil-despues.jpg', width: 380, height: 16249 },
    },
    changes: [
      'Cabecera con varios mensajes, acceso directo a los másters y a un quiz para elegir.',
      'Cifras de la escuela y empresas colaboradoras al principio de la página.',
      'Buscador de másters por área, con duración y próximo inicio en cada ficha.',
      'Opiniones de alumnos publicadas en LinkedIn y en vídeo.',
      'Apartados propios para las acreditaciones y la formación para empresas.',
      'Preguntas frecuentes en dos columnas, agrupadas por tema.',
    ],
    link: { href: 'https://nuclio.school/', label: 'Ver la home' },
  },
  {
    title: 'Landings orgánicas',
    desktop: {
      subject: 'Landing del máster en Product Management',
      before: { caption: 'Máster presencial en Product Management. Octubre de 2026.', src: 'nuclio-landing-antes.jpg', width: 1100, height: 4691 },
      after: { caption: 'Máster online en Product Management. Diciembre de 2026.', src: 'nuclio-landing-despues.jpg', width: 966, height: 8000 },
    },
    mobile: {
      subject: 'Landing del máster en Data Science & AI',
      caption: 'Máster en Data Science & AI, en móvil.',
      before: { src: 'nuclio-landing-movil-antes.jpg', width: 209, height: 8000 },
      after: { src: 'nuclio-landing-movil-despues.jpg', width: 380, height: 21492 },
    },
    changes: [
      'Modalidad, duración y próxima convocatoria a la vista, con un botón para hablar con un asesor.',
      'Cifras de la escuela justo debajo de la cabecera.',
      'Plan de estudios en dos columnas: la lista de módulos y el detalle del que eliges.',
      'Salidas profesionales con rangos salariales por nivel.',
      'Vídeos de alumnos y opiniones publicadas en LinkedIn.',
      'Apartados propios para la financiación y los másters relacionados.',
    ],
    link: { href: 'https://nuclio.school/digital-product-management-master-intensivo/', label: 'Ver la landing' },
  },
];
