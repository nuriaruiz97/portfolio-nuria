# Núria Ruiz Font · Portfolio

Portfolio personal de **Núria Ruiz Font**, desarrolladora web y diseñadora UI/UX. Publicado en [nuriaruizfont.com](https://nuriaruizfont.com).

Hecho con **React** y **Vite**, sin más dependencias. Al construirla, el contenido se escribe también en el HTML, para que buscadores y redes lo lean sin ejecutar JavaScript.

## Verlo en local

Hace falta [Node.js](https://nodejs.org) (versión LTS). La primera vez:

```bash
npm install
```

Y para trabajar:

```bash
npm run dev
```

Abre la dirección que aparece en la terminal (`http://localhost:5173`). Los cambios se ven al guardar.

Para ver la versión final, tal como se publica:

```bash
npm run build
npm run preview
```

## Estructura

```
.
├── index.html              # Título, descripción y datos para compartir
├── src/
│   ├── App.jsx             # Cabecera, páginas, cortina y cursor
│   ├── pages/              # Inicio, Proyectos y Currículum
│   ├── components/         # Piezas: tarjetas, capturas, titulares, manos ASCII...
│   ├── hooks/              # Navegación, scroll y movimiento
│   ├── data/               # Textos: proyectos, nuclio.school, rediseño y CV
│   ├── i18n/               # Traducciones al catalán (ca.js) y al inglés (en.js)
│   └── styles.css
├── public/                 # Se publica tal cual
│   ├── assets/             # Imágenes y CV en PDF
│   └── hiring-day/         # Demo del Hiring Day (HTML independiente)
└── scripts/prerender.js    # Escribe el contenido en el HTML final
```

## Actualizar contenido

- **Proyectos:** `src/data/projects.js`. Cada proyecto usa tres imágenes de `public/assets/img/` con su `slug`.
- **Experiencia y tecnologías:** `src/data/cv.js`. La formación está en `src/pages/Curriculum.jsx`.
- **CV:** sustituye los PDF de `public/assets/cv/` manteniendo el nombre. Qué PDF descarga cada idioma se decide en `src/data/contact.js`.
- **Capturas:** reemplaza las de `public/assets/img/` manteniendo el nombre.

## Idiomas

La web está en castellano (`/`), catalán (`/ca/`) e inglés (`/en/`). Los textos se escriben en castellano y `src/i18n/ca.js` y `src/i18n/en.js` guardan la traducción de cada uno. Al cambiar un texto en castellano hay que cambiarlo también, a la izquierda, en esos dos archivos. Si falta una traducción, ese texto sale en castellano y `npm run build` avisa.

## Publicar

Cada cambio en `main` se construye y se publica solo (`.github/workflows/deploy.yml`). En **Settings › Pages**, la opción **Source** tiene que ser **GitHub Actions**.

## Contacto

- Email: [nuriaruizfont@gmail.com](mailto:nuriaruizfont@gmail.com)
- LinkedIn: [linkedin.com/in/nuriaruizfont](https://www.linkedin.com/in/nuriaruizfont/)
